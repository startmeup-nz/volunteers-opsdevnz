export type ContributionArea = {
  number: string;
  title: string;
  text: string;
};

export const contributionAreas: readonly ContributionArea[] = [
  {
    number: '01',
    title: 'Frontend & Node.js',
    text: 'Build practical, accessible tools and improve the web experience.',
  },
  {
    number: '02',
    title: 'Documentation',
    text: 'Make technical knowledge easier to find, understand, and use.',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Help create clear, inclusive experiences for the community.',
  },
  {
    number: '04',
    title: 'DevOps & community',
    text: 'Strengthen the systems and relationships behind the work.',
  },
];
