export type SkillLevel = 'expert' | 'proficient' | 'familiar';

export type SkillItem = {
  name: string;
  icon: string;
  level: SkillLevel;
};

export type SkillCategory = {
  category: 'Data Engineering' | 'Cloud & DevOps' | 'Databases' | 'Software Arch';
  skills: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Data Engineering',
    skills: [
      { name: 'Python', icon: 'FileJson2', level: 'expert' },
      { name: 'Apache Spark', icon: 'Database', level: 'expert' },
      { name: 'Kafka', icon: 'Waypoints', level: 'proficient' },
      { name: 'Airflow', icon: 'Workflow', level: 'expert' },
      { name: 'Hadoop', icon: 'Boxes', level: 'proficient' },
      { name: 'ETL/ELT Modeling', icon: 'GitBranch', level: 'expert' }
    ]
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'AWS (S3, Redshift, Glue, IAM)', icon: 'Cloud', level: 'expert' },
      { name: 'Docker', icon: 'Container', level: 'proficient' },
      { name: 'CI/CD Pipelines', icon: 'GitPullRequest', level: 'proficient' },
      { name: 'Linux/Bash', icon: 'Cpu', level: 'proficient' }
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'Database', level: 'expert' },
      { name: 'MySQL', icon: 'Database', level: 'proficient' },
      { name: 'NoSQL (MongoDB, Cassandra, Neo4j)', icon: 'Server', level: 'proficient' }
    ]
  },
  {
    category: 'Software Arch',
    skills: [
      { name: 'Java', icon: 'FileCode2', level: 'proficient' },
      { name: 'JavaScript', icon: 'FileCode2', level: 'proficient' },
      { name: 'RESTful APIs', icon: 'Waypoints', level: 'expert' },
      { name: 'Agile Workflows', icon: 'Workflow', level: 'expert' }
    ]
  }
];
