/**
 * Account settings, ported verbatim from v1/index.html #page-settings-account
 * (line 11607): organization name, industry/company-size selects, timezone,
 * and a Cancel/Save actions row. Uses existing .form-group/.form-input/
 * .form-select/.form-row/.card classes — no page-specific CSS.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';

export function AccountPage() {
  const [orgName, setOrgName] = useState('Acme Corp');
  const [industry, setIndustry] = useState('E-commerce');
  const [companySize, setCompanySize] = useState('51-200');
  const [timezone, setTimezone] = useState('(UTC-08:00) Pacific Time');

  return (
    <div className="account-page">
      <StickyHeader pageId="settings-account" />
      <p className="page-desc">Manage your account settings and organization details.</p>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Organization name</label>
          <input className="form-input" value={orgName} onChange={(e) => setOrgName(e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Industry</label>
            <select className="form-input form-select" value={industry} onChange={(e) => setIndustry(e.target.value)}>
              <option>E-commerce</option>
              <option>SaaS</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Company size</label>
            <select
              className="form-input form-select"
              value={companySize}
              onChange={(e) => setCompanySize(e.target.value)}
            >
              <option>51-200</option>
              <option>201-1000</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Timezone</label>
          <select className="form-input form-select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
            <option>(UTC-08:00) Pacific Time</option>
            <option>(UTC-05:00) Eastern Time</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline">
            Cancel
          </button>
          <button type="button" className="btn btn-primary">
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
