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
      'DuckDB',
      'dbt',
      'Docker',
      'Git'
    ]
  },
  {
    title: 'Studied in courses',
    items: ['AWS (S3, Redshift, Glue)', 'MongoDB', 'Cassandra', 'Neo4j']
  },
  {
    title: 'Languages',
    items: [
      'Arabic (native)',
      'English (upper-intermediate to advanced)',
      'French (upper-intermediate to advanced)',
      'German (beginner)'
    ]
  }
];
