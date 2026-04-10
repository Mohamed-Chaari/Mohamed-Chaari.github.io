export type SkillLevel = 'expert' | 'proficient' | 'familiar';

export type SkillItem = {
  name: string;
  icon: string;
  level: SkillLevel;
};

export type SkillCategory = {
  category: 'Data Pipelines' | 'Cloud & Infra' | 'Backend' | 'DevOps';
  skills: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Data Pipelines',
    skills: [
      { name: 'Apache Airflow', icon: 'Workflow', level: 'expert' },
      { name: 'Apache Spark', icon: 'DatabaseZap', level: 'proficient' },
      { name: 'dbt', icon: 'GitBranch', level: 'proficient' },
      { name: 'Kafka', icon: 'Waypoints', level: 'familiar' }
    ]
  },
  {
    category: 'Cloud & Infra',
    skills: [
      { name: 'AWS', icon: 'Cloud', level: 'expert' },
      { name: 'Terraform', icon: 'Boxes', level: 'proficient' },
      { name: 'Kubernetes', icon: 'ShipWheel', level: 'familiar' },
      { name: 'Serverless', icon: 'Cpu', level: 'proficient' }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'Server', level: 'expert' },
      { name: 'TypeScript', icon: 'FileCode2', level: 'expert' },
      { name: 'Python', icon: 'FileJson2', level: 'proficient' },
      { name: 'PostgreSQL', icon: 'Database', level: 'expert' }
    ]
  },
  {
    category: 'DevOps',
    skills: [
      { name: 'GitHub Actions', icon: 'GitPullRequest', level: 'expert' },
      { name: 'Docker', icon: 'Container', level: 'proficient' },
      { name: 'Prometheus', icon: 'Activity', level: 'familiar' },
      { name: 'Grafana', icon: 'LineChart', level: 'familiar' }
    ]
  }
];
