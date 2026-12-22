// "status" is the small text under the title.
// "link" is optional: paste the public certificate URL and a "View certificate" link appears.

export type Certification = {
  title: string;
  provider: string;
  status: string;
  link?: string;
};

export const certifications: Certification[] = [
  {
    title: 'IBM Data Engineering',
    provider: 'IBM',
    status: 'Completed',
    link: 'https://coursera.org/share/61efd7c38d7b03cef0355bb0f39596d0'
  },
  {
    title: 'IBM Data Architecture',
    provider: 'IBM',
    status: 'Completed'
  },
  {
    title: 'IBM Data Warehouse Engineer',
    provider: 'IBM',
    status: 'Completed',
    link: 'https://coursera.org/share/16381b7edf2dcb32a782dcf90135dae8'
  },
  {
    title: 'IBM DBA with GenAI',
    provider: 'IBM',
    status: 'Completed'
  },
  {
    title: 'Data Engineering on AWS',
    provider: 'DeepLearning.AI',
    status: 'In progress, 3 of 4 courses done'
  },
  {
    title: 'Data Engineer Associate',
    provider: 'Databricks',
    status: 'Planned, exam in January 2027'
  }
];
