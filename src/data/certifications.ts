// "status" is the small text under the title.
// "link" is optional: paste the public certificate URL and a "Certificate" link appears.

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
    link: 'https://coursera.org/share/a0a309494b21ee2a4ad5e27f03dc2aa3'
  },
  {
    title: 'IBM Data Architecture',
    provider: 'IBM',
    status: 'Completed',
    link: 'https://coursera.org/share/1dbaef4ec8c96c4805b60b2d07beaf7a'
  },
  {
    title: 'IBM Data Warehouse Engineer',
    provider: 'IBM',
    status: 'Completed',
    link: 'https://coursera.org/share/16381b7edf2dcb32a782dcf90135dae8'
  },
  {
    title: 'IBM Relational Database Administrator with GenAI',
    provider: 'IBM',
    status: 'Completed',
    link: 'https://coursera.org/share/beef593cb1e91847e99cb86f932aa7ea'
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
