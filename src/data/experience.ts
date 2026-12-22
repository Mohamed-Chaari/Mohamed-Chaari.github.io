// Experience and education, newest first.

export type TimelineEntry = {
  period: string;
  title: string;
  place: string;
  text: string;
};

export const experience: TimelineEntry[] = [
  {
    period: 'Jul to Aug 2026',
    title: 'Data Engineering Intern',
    place: 'Acteol, remote',
    text: 'I built Python and PySpark pipelines that validate, clean and structure raw log data. I also started ThreatLake there and built its first version.'
  },
  {
    period: 'Jul to Aug 2025',
    title: 'Software Developer Intern',
    place: 'SiFAST, Sfax',
    text: 'I worked on iOS features in Swift, and on CI/CD for a web project.'
  }
];

export const education: TimelineEntry[] = [
  {
    period: 'Mar to Aug 2027',
    title: 'Exchange semester, Computer Science',
    place: 'Hochschule Karlsruhe (HKA)',
    text: 'Admitted. Courses are online and in blocks, so I can do my internship at the same time, anywhere in Germany.'
  },
  {
    period: 'Oct 2026 to Mar 2027',
    title: 'Erasmus+ semester',
    place: 'University of Tübingen',
    text: 'Courses include Deep Learning, Data Literacy and Advanced Information Retrieval.'
  },
  {
    period: '2024 to 2027',
    title: 'Licence in Computer Science, Big Data and Data Analytics',
    place: 'ISIMS, University of Sfax',
    text: 'Graduating September 2027.'
  }
];
