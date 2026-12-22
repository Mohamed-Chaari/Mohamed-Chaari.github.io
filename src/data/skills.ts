// Each group is one row in the Skills section.

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Used in projects',
    items: [
      'Python',
      'SQL',
      'PySpark',
      'Delta Lake',
      'Kafka',
      'Airflow',
      'PostgreSQL',
      'FastAPI',
      'scikit-learn',
      'Docker',
      'Git'
    ]
  },
  {
    title: 'Also used',
    items: ['DuckDB', 'dbt']
  },
  {
    title: 'Studied in courses',
    items: ['AWS (S3, Redshift, Glue)', 'MongoDB', 'Cassandra', 'Neo4j']
  }
];

// Shown under the skills.
export const languages: { name: string; level: string }[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Upper-intermediate to advanced' },
  { name: 'French', level: 'Upper-intermediate to advanced' },
  { name: 'German', level: 'Beginner' }
];
