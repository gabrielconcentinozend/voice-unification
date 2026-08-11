#!/usr/bin/env python3
"""
Dev server for the AI agents prototype.
- Serves static files on port 3000
- Proxies POST /feedback to Confluence (bypasses CORS)
"""

import http.server
import json
import urllib.request
import urllib.error
import base64
import os

CONFLUENCE_EMAIL     = 'caroline.murphy@zendesk.com'
CONFLUENCE_API_TOKEN = os.environ.get('CONFLUENCE_API_TOKEN', '')  # set via env var
CONFLUENCE_PAGE_ID   = '8358298619'
CONFLUENCE_BASE      = 'https://zendesk.atlassian.net'

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable browser caching so edits are always reflected on refresh
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def confluence_request(self, url, method='GET', data=None):
        credentials = base64.b64encode(f'{CONFLUENCE_EMAIL}:{CONFLUENCE_API_TOKEN}'.encode()).decode()
        req = urllib.request.Request(url, data=data, method=method)
        req.add_header('Authorization', f'Basic {credentials}')
        req.add_header('Content-Type', 'application/json')
        with urllib.request.urlopen(req) as resp:
            return json.loads(resp.read().decode())

    def do_POST(self):
        if self.path == '/feedback':
            length = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(length))

            name      = body.get('name', '') or 'Anonymous'
            version   = body.get('version', '')
            page      = body.get('page', '')
            feedback  = body.get('feedback', '')
            timestamp = body.get('timestamp', '')

            def esc(s):
                return str(s).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('\n','<br/>')

            def reply(code, ok, msg=''):
                self.send_response(code)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'ok': ok, 'error': msg}).encode())

            try:
                # GET current page content and version
                get_url = f'{CONFLUENCE_BASE}/wiki/rest/api/content/{CONFLUENCE_PAGE_ID}?expand=body.storage,version'
                current = self.confluence_request(get_url)
                current_version = current['version']['number']
                current_body = current['body']['storage']['value']
                title = current['title']

                # Build the new table row
                new_row = (
                    f'<tr>'
                    f'<td><p>{esc(timestamp)}</p></td>'
                    f'<td><p>{esc(version)}</p></td>'
                    f'<td><p>{esc(page)}</p></td>'
                    f'<td><p>{esc(name)}</p></td>'
                    f'<td><p>{esc(feedback)}</p></td>'
                    f'</tr>'
                )

                # Inject row before </tbody> if present, else before </table>
                if '</tbody>' in current_body:
                    updated_body = current_body.replace('</tbody>', new_row + '</tbody>', 1)
                elif '</table>' in current_body:
                    updated_body = current_body.replace('</table>', new_row + '</table>', 1)
                else:
                    # No table found — fall back to appending the row as plain text
                    updated_body = current_body + f'<p>{esc(timestamp)} | {esc(version)} | {esc(page)} | {esc(name)} | {esc(feedback)}</p>'

                # PUT updated page
                put_url = f'{CONFLUENCE_BASE}/wiki/rest/api/content/{CONFLUENCE_PAGE_ID}'
                put_payload = json.dumps({
                    'version': {'number': current_version + 1},
                    'title': title,
                    'type': 'page',
                    'body': {'storage': {'value': updated_body, 'representation': 'storage'}}
                }).encode()

                self.confluence_request(put_url, method='PUT', data=put_payload)
                reply(200, True)
                print(f'  Feedback recorded: {version} | {page} | {name}')

            except urllib.error.HTTPError as e:
                err = e.read().decode()
                print(f'  Confluence error {e.code}: {err}')
                reply(e.code, False, err)
            except Exception as e:
                print(f'  Error: {e}')
                reply(500, False, str(e))
        else:
            self.send_response(404)
            self.end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def log_message(self, format, *args):
        print(f'  {self.address_string()} - {format % args}')

if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    port = 3000
    # Threaded: browsers hold keep-alive connections open, and a single-threaded server
    # stops answering anyone else while one is parked.
    server = http.server.ThreadingHTTPServer(('', port), Handler)
    print(f'Serving on http://localhost:{port}')
    server.serve_forever()
