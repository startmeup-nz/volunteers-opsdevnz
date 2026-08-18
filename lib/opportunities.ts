export type Opportunity = {
  title: string;
  summary: string;
  category: string;
  issueUrl: string;
};

export const featuredOpportunities: Opportunity[] = [
  {
    title: 'Scaffold the volunteer landing page',
    summary: 'Help shape the public home for future OpsDev.nz contributors.',
    category: 'Frontend',
    issueUrl: 'https://github.com/startmeup-nz/volunteers-opsdevnz/issues/1',
  },
  {
    title: 'Draft the contributor onboarding outline',
    summary: 'Make the path from first hello to first pull request clear.',
    category: 'Documentation',
    issueUrl: 'https://github.com/startmeup-nz/volunteers-opsdevnz/issues/2',
  },
];
