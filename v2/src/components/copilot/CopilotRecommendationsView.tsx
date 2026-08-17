/**
 * Copilot "Recommendations" view — opened from the Menu's "Recommendations"
 * row, ported from the Figma Copilot Sheet frame (node 2374:30087 within
 * 2374:30088). A search field over a card list of recommendations, each
 * tagged by feature area. Static demo data — the two lorem-ipsum placeholder
 * cards from the Figma dump were replaced with real recommendation copy
 * rather than shipping filler text.
 */
import { useState } from 'react';
import SearchIcon from '@zendesk-ui/assets/icons/20px/magnifying-glass.svg?react';
import ChevronRightIcon from '@zendesk-ui/assets/icons/20px/chevron-right.svg?react';
import './CopilotRecommendationsView.css';

type RecommendationTag = 'Procedures' | 'Triggers' | 'Macros';

interface Recommendation {
  title: string;
  desc: string;
  tag: RecommendationTag;
}

const TAG_CLASS: Record<RecommendationTag, string> = {
  Procedures: 'tag tag-green',
  Triggers: 'tag tag-blue',
  Macros: 'tag tag-azure',
};

const RECOMMENDATIONS: Recommendation[] = [
  { title: 'Change ticket status for intent: Unsolicited marketing', desc: 'Resolution time could improve by 1h 05min', tag: 'Procedures' },
  { title: 'Route specific tickets to assignee: EMEA Group', desc: 'Resolution time could improve by 2h 45min', tag: 'Triggers' },
  { title: 'Turn on suggested macros', desc: 'Resolution time could improve by 50min', tag: 'Macros' },
  { title: 'Create a new procedure based on top intents', desc: 'Resolution time could improve', tag: 'Procedures' },
  { title: 'Simplify overlapping routing rules', desc: 'Resolution time could improve by 1h 20min', tag: 'Triggers' },
  { title: 'Enable macro suggestions for billing tickets', desc: 'Resolution time could improve by 35min', tag: 'Macros' },
];

export function CopilotRecommendationsView() {
  const [query, setQuery] = useState('');
  const filtered = RECOMMENDATIONS.filter((r) => r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="copilot-recs">
      <div className="copilot-recs__search">
        <SearchIcon aria-hidden="true" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for recommendations" />
      </div>
      <div className="copilot-recs__list">
        {filtered.map((rec) => (
          <button type="button" key={rec.title} className="copilot-recs__card">
            <div className="copilot-recs__card-body">
              <p className="copilot-recs__card-title">{rec.title}</p>
              <p className="copilot-recs__card-desc">{rec.desc}</p>
              <span className={TAG_CLASS[rec.tag]}>{rec.tag}</span>
            </div>
            <ChevronRightIcon aria-hidden="true" className="copilot-recs__card-chevron" />
          </button>
        ))}
        {filtered.length === 0 && <p className="copilot-recs__empty">No recommendations match “{query}”.</p>}
      </div>
    </div>
  );
}
