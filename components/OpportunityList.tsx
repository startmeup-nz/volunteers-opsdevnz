import type { Opportunity } from '@/lib/opportunities';
import { site } from '@/lib/site';

export function OpportunityList({ opportunities }: { opportunities: Opportunity[] }) {
  if (opportunities.length === 0) {
    return (
      <div className="empty-state">
        <p>No featured opportunities are listed right now.</p>
        <a className="text-link" href={site.issues}>Browse good first issues on GitHub</a>
      </div>
    );
  }

  return (
    <div className="opportunity-grid">
      {opportunities.map((opportunity) => (
        <article className="opportunity-card" key={opportunity.issueUrl}>
          <p className="eyebrow">{opportunity.category}</p>
          <h3>{opportunity.title}</h3>
          <p>{opportunity.summary}</p>
          <a className="text-link" href={opportunity.issueUrl}>View the issue</a>
        </article>
      ))}
    </div>
  );
}
