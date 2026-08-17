/**
 * Languages, ported from v1/index.html #page-agentbuilder-languages
 * (lines 11714-11832): a sync-with-Zendesk info banner, the default
 * language settings card, and a table of translation languages with a
 * translation-type tag and a formal-pronouns toggle per row (v1's hand-rolled
 * `.toggle` switch, reused via global.css's ported `.toggle` classes).
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import './LanguagesPage.css';

interface LanguageRow {
  id: string;
  flag: string;
  name: string;
  translationType: 'Automatic' | 'Manual';
  formalPronouns: boolean;
}

const INITIAL_LANGUAGES: LanguageRow[] = [
  { id: 'fr', flag: '🇫🇷', name: 'French', translationType: 'Automatic', formalPronouns: false },
  { id: 'de', flag: '🇩🇪', name: 'German', translationType: 'Automatic', formalPronouns: false },
  { id: 'pl', flag: '🇵🇱', name: 'Polish', translationType: 'Automatic', formalPronouns: false },
  { id: 'pt', flag: '🇪🇸', name: 'Portuguese', translationType: 'Automatic', formalPronouns: false },
  { id: 'ga', flag: '🇮🇪', name: 'Irish', translationType: 'Automatic', formalPronouns: false },
  { id: 'en-us', flag: '🇺🇸', name: 'American English', translationType: 'Automatic', formalPronouns: false },
  { id: 'he', flag: '🇮🇱', name: 'Hebrew', translationType: 'Automatic', formalPronouns: false },
  { id: 'it', flag: '🇮🇹', name: 'Italian', translationType: 'Automatic', formalPronouns: false },
  { id: 'pt-br', flag: '🇧🇷', name: 'Brazilian Portuguese', translationType: 'Manual', formalPronouns: false },
  { id: 'ti', flag: '🇪🇷', name: 'Tigrinya', translationType: 'Manual', formalPronouns: true },
];

const COLUMNS: DataTableColumn[] = [
  { id: 'language', label: 'Language', width: '35%' },
  { id: 'translationType', label: 'Translation type', width: '25%' },
  { id: 'formalPronouns', label: 'Use formal pronouns', width: '30%' },
  { id: 'actions', label: '', width: '10%' },
];

export function LanguagesPage() {
  const [languages, setLanguages] = useState(INITIAL_LANGUAGES);

  const toggleFormalPronouns = (id: string) => {
    setLanguages((prev) => prev.map((lang) => (lang.id === id ? { ...lang, formalPronouns: !lang.formalPronouns } : lang)));
  };

  const rows: DataTableRow[] = languages.map((lang) => ({
    language: (
      <div className="lang-cell">
        <span className="lang-flag">{lang.flag}</span>
        <span>{lang.name}</span>
      </div>
    ),
    translationType: (
      <span className={lang.translationType === 'Automatic' ? 'lang-tag-auto' : 'lang-tag-manual'}>
        {lang.translationType}
      </span>
    ),
    formalPronouns: (
      <div
        className={`toggle${lang.formalPronouns ? ' on' : ''}`}
        onClick={() => toggleFormalPronouns(lang.id)}
        role="switch"
        aria-checked={lang.formalPronouns}
      >
        <span className="toggle-label toggle-no">Off</span>
        <span className="toggle-label toggle-yes">On</span>
      </div>
    ),
    actions: (
      <button type="button" className="more-btn" aria-label="Row actions">
        <svg width={4} height={16} viewBox="0 0 4 16" fill="currentColor" aria-hidden="true">
          <circle cx={2} cy={2} r={1.5} />
          <circle cx={2} cy={8} r={1.5} />
          <circle cx={2} cy={14} r={1.5} />
        </svg>
      </button>
    ),
  }));

  return (
    <div className="languages-page">
      <StickyHeader pageId="agentbuilder-languages" />
      <p className="page-desc">Personalize your AI agent to match your business</p>

      <div className="lang-form">
        <div className="lang-info-banner">
          <div className="lang-info-icon" aria-hidden="true">
            <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
              <path
                d="M8.5704 11.7704C8.72346 11.6168 8.79999 11.4267 8.79999 11.2V8C8.79999 7.77333 8.72319 7.58346 8.5696 7.4304C8.416 7.27733 8.22613 7.20053 8 7.2C7.77386 7.19946 7.584 7.27626 7.4304 7.4304C7.2768 7.58453 7.2 7.7744 7.2 8V11.2C7.2 11.4267 7.2768 11.6168 7.4304 11.7704C7.584 11.924 7.77386 12.0005 8 12C8.22613 11.9995 8.41626 11.9235 8.5704 11.7704ZM8.5704 5.3696C8.72346 5.21653 8.79999 5.02667 8.79999 4.8C8.79999 4.57333 8.72319 4.38347 8.5696 4.2304C8.416 4.07733 8.22613 4.00053 8 4C7.77386 3.99947 7.584 4.07627 7.4304 4.2304C7.2768 4.38453 7.2 4.5744 7.2 4.8C7.2 5.0256 7.2768 5.21573 7.4304 5.3704C7.584 5.52507 7.77386 5.6016 8 5.6C8.22613 5.5984 8.41626 5.5216 8.5704 5.3696ZM8 16C6.89333 16 5.85333 15.7899 4.88 15.3696C3.90667 14.9493 3.06 14.3795 2.34 13.66C1.62 12.9405 1.05013 12.0939 0.630401 11.12C0.210668 10.1461 0.000534346 9.10613 1.01266e-06 8C-0.00053232 6.89386 0.209601 5.85387 0.630401 4.88C1.0512 3.90613 1.62107 3.05947 2.34 2.34C3.05893 1.62053 3.9056 1.05067 4.88 0.6304C5.8544 0.210133 6.8944 0 8 0C9.10559 0 10.1456 0.210133 11.12 0.6304C12.0944 1.05067 12.9411 1.62053 13.66 2.34C14.3789 3.05947 14.9491 3.90613 15.3704 4.88C15.7917 5.85387 16.0016 6.89386 16 8C15.9984 9.10613 15.7883 10.1461 15.3696 11.12C14.9509 12.0939 14.3811 12.9405 13.66 13.66C12.9389 14.3795 12.0923 14.9496 11.12 15.3704C10.1477 15.7912 9.10773 16.0011 8 16Z"
                fill="#0C0C0D"
                fillOpacity={0.8}
              />
            </svg>
          </div>
          <div className="lang-info-text">
            You can only add automatic translations for languages that are activated on your Zendesk account.
            <br />
            Go to{' '}
            <a href="#">
              account settings
              <svg width={12} height={12} viewBox="0 0 12 12" fill="none" style={{ verticalAlign: 'middle', marginLeft: 2 }}>
                <path
                  d="M9 6.5V9.5C9 10.0523 8.55228 10.5 8 10.5H2.5C1.94772 10.5 1.5 10.0523 1.5 9.5V4C1.5 3.44772 1.94772 3 2.5 3H5.5M7.5 1.5H10.5V4.5M10.5 1.5L5.5 6.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>{' '}
            to manage and then sync changes.
          </div>
          <button type="button" className="btn btn-primary btn-sm">
            Sync
            <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 4 }}>
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
          </button>
        </div>

        <div className="lang-section">
          <div>
            <div className="lang-section-title">Default language</div>
            <div className="lang-section-hint">Used as the reference for automatic translations and when local is unknown</div>
          </div>
          <div className="lang-default-card">
            <div className="lang-default-card-left">
              <span className="lang-flag">🇺🇸</span>
              <div className="lang-name-wrap">
                <span className="lang-name">English (US)</span>
                <span className="lang-tag-default">Default</span>
              </div>
            </div>
            <button type="button" className="btn btn-sm btn-view">
              Edit
            </button>
          </div>
        </div>

        <div className="lang-section">
          <div className="lang-section-title lang-section-title--row">
            <span>Translation languages</span>
            <button type="button" className="btn btn-outline btn-sm">
              + Add new language
            </button>
          </div>
          <DataTable columns={COLUMNS} rows={rows} options={{ caption: 'Translation languages' }} />
        </div>
      </div>
    </div>
  );
}
