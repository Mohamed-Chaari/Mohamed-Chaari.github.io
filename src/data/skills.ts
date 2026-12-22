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
      'TimescaleDB',
      'FastAPI',
      'scikit-learn',
      'Docker',
      'Git'
    ]
  },
  {
    title: 'Also used',
    items: [
      'DuckDB',
      'dbt',
      'Java',
      'Bash',
      'pandas',
      'Linux',
      'CI/CD',
      'Data modeling',
      'ETL/ELT',
      'REST APIs'
    ]
  },
  {
    title: 'Studied in courses',
    items: ['AWS (S3, Redshift, Glue)', 'MongoDB', 'Cassandra', 'Neo4j']
  }
];

// Shown under the skills.
export const languages: { name: string; level: string }[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B2 to C1' },
  { name: 'French', level: 'B2' },
  { name: 'German', level: 'Beginner' }
];
