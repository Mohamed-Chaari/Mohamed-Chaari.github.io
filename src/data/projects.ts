// All project text lives here. The order in this list is the order on the site.
//
// - "slug" is the page address: 'goalflow' becomes /projects/goalflow. Do not change it later.
// - "size" is 'featured' (wide, with a screenshot), 'normal' or 'small'.
// - "repo" is optional. If there is no public repo, use "codeNote" instead.
// - "page" is optional. Without it, the project has a card but no page of its own.

export type DiagramBox = {
  title: string;
  text: string;
};

// One step of the diagram. If a step has two boxes, the second one feeds the first one.
export type DiagramStep = DiagramBox[];

export type Screenshot = {
  // File name without the extension. The files are in public/projects/.
  file: string;
  alt: string;
  caption: string;
};

export type ProjectPage = {
  // Short text for Google and link previews.
  description: string;
  problem: string[];
  diagram: DiagramStep[];
  diagramNote: string;
  // Optional: one longer story worth telling.
  story?: { title: string; paragraphs: string[] };
  decisions: { title: string; text: string }[];
  results?: string[];
  limits: string[];
  screenshots?: Screenshot[];
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  size: 'featured' | 'normal' | 'small';
  summary: string;
  tools: string[];
  // Optional: the path of the data, shown on the card.
  flow?: string[];
  repo?: string;
  codeNote?: string;
  figures?: { value: string; label: string }[];
  figuresNote?: string;
  page?: ProjectPage;
};

export const projects: Project[] = [
  {
    slug: 'threatlake',
    title: 'ThreatLake',
    kind: 'Started at Acteol, continued as my end-of-year academic project',
    size: 'featured',
    summary:
      'Collects real attacks on honeypots from the HoneyDB community feed, cleans them in a Delta Lake with Spark, and flags the attacker IPs that behave differently from the rest.',
    tools: ['Python', 'PySpark', 'Delta Lake', 'scikit-learn', 'FastAPI'],
    repo: 'https://github.com/Mohamed-Chaari/ThreatLake_PFA',
    figures: [
      { value: '42,000', label: 'raw events' },
      { value: '41,793', label: 'after deduplication' },
      { value: '1,516', label: 'attacker IPs' },
      { value: '42', label: 'flagged IPs' }
    ],
    figuresNote: 'Data from 25 November to 1 December 2026.',
    page: {
      description:
        'How I built a small Delta Lake with Spark that collects honeypot attacks from HoneyDB and flags unusual attacker IPs.',
      problem: [
        'A honeypot is a fake server that waits to be attacked. HoneyDB collects events from many of them and shares the feed.',
        'The feed does not say which attackers are worth a look. ThreatLake cleans the events, builds a profile for each attacker IP, and flags the ones that behave differently from the rest.'
      ],
      diagram: [
        [{ title: 'HoneyDB API', text: 'Sampled pages spread over each day' }],
        [
          {
            title: 'Bronze',
            text: 'Raw events, plus a quarantine for broken lines'
          }
        ],
        [{ title: 'Silver', text: 'Clean events, each one kept once' }],
        [
          { title: 'Gold', text: 'Attacker profiles, timeline and alerts' },
          {
            title: 'Detectors',
            text: 'Isolation Forest and a service-scan rule'
          }
        ],
        [{ title: 'FastAPI', text: 'Two read-only endpoints' }],
        [{ title: 'Dashboard', text: 'Alerts, attackers and map' }]
      ],
      diagramNote:
        'Spark builds bronze, silver and gold as Delta tables. The detectors read silver and write their alerts to gold.',
      story: {
        title: 'The rule that never fired',
        paragraphs: [
          'My first rule looked for port scans: one IP trying many ports. On real data it never fired.',
          'The reason was in the source. HoneyDB does not report destination ports, so the column my rule needed was always empty.',
          'HoneyDB does report which service was hit, such as SSH or HTTP. I replaced the rule with one that counts the services an IP touches. To choose the threshold, I looked at one sampled day: 331 of 332 IPs touched exactly one service. So the rule flags any IP that touches more than one.'
        ]
      },
      decisions: [
        {
          title: 'Keep the raw data',
          text: 'Bronze stores every line as it arrived. If I change a later step, I can rebuild it from there. Lines that are not valid JSON go to a quarantine table and do not stop the run.'
        },
        {
          title: 'Use a hash to remove duplicates',
          text: 'The event ID is a hash of the raw line. The same event fetched twice gets the same ID and is kept once. This removed 207 events.'
        },
        {
          title: 'Score IPs, not events',
          text: 'One event says little. For each IP I compute the number of events, services, sessions and active hours, and the share of bare connections.'
        },
        {
          title: 'Use a model and a rule together',
          text: 'Isolation Forest finds unusual IPs but does not say why. The rule finds one behaviour that is easy to explain. The rule adds 11 IPs that the model does not flag.'
        },
        {
          title: 'No Spark in the API',
          text: 'The API reads the gold tables with the deltalake Python package. It needs no Java and stays one short file.'
        }
      ],
      results: [
        '42 of 1,516 IPs were flagged: 30 by Isolation Forest, 11 by the service-scan rule and 1 by both.',
        '45.2% of the flagged IPs are on HoneyDB’s known-bad list, against 42.2% of the others. That is a small difference, so I do not use it as proof that the detectors work.'
      ],
      limits: [
        'There are no labels, so precision and recall are unknown.',
        'Isolation Forest is set to flag about 2% of the IPs. That is a setting, not a measured attack rate.',
        'Each day is a sample of the feed, not the full day.',
        'It runs in batch on one machine. It is not real time.'
      ],
      screenshots: [
        {
          file: 'threatlake-alerts',
          alt: 'ThreatLake dashboard, Alerts tab: 42 alerts, 1,516 attacker IPs, and a table of flagged IPs with country, organization, number of events and anomaly score.',
          caption: 'Alerts: the flagged IPs and which detector flagged them.'
        },
        {
          file: 'threatlake-attackers',
          alt: 'ThreatLake dashboard, Attackers tab: a table of all 1,516 IPs sorted by number of events, with first seen and last seen times.',
          caption: 'Attackers: every IP, with search and sorting.'
        },
        {
          file: 'threatlake-map',
          alt: 'ThreatLake dashboard, Map tab: a world map with one circle per attacker IP. Bigger circles mean more events.',
          caption: 'Map: 1,515 of the 1,516 IPs have a location.'
        }
      ]
    }
  },
  {
    slug: 'meteo-tunisie',
    title: 'Météo Tunisie',
    kind: 'Team project',
    size: 'normal',
    summary:
      'Weather data for 221 cities in Tunisia’s 24 governorates: about 403,000 daily rows from 2020 to 2024, and current conditions refreshed every 15 minutes. Kafka feeds PostgreSQL, invalid messages go to a dead letter queue, and Airflow computes daily statistics.',
    flow: ['Weather data', 'Kafka', 'PostgreSQL', 'FastAPI'],
    tools: ['Kafka', 'PostgreSQL', 'Airflow', 'FastAPI'],
    codeNote: 'Code available on request'
    // No "page" yet: my own part in the team still has to be written.
  },
  {
    slug: 'goalflow',
    title: 'GoalFlow',
    kind: 'Daily batch pipeline',
    size: 'normal',
    summary:
      'Football data from the Premier League, La Liga and Serie A, processed once a day. A producer sends API-Football data to Kafka, a PySpark job writes metrics to PostgreSQL, and a Plotly report shows the result.',
    flow: ['API-Football', 'Kafka', 'PySpark', 'PostgreSQL', 'Report'],
    tools: [
      'Python',
      'Kafka',
      'PySpark',
      'Airflow',
      'PostgreSQL',
      'Plotly',
      'Docker'
    ],
    repo: 'https://github.com/Mohamed-Chaari/GoalFlow',
    page: {
      description:
        'A daily batch pipeline for football data: API-Football to Kafka, PySpark to PostgreSQL, and a Plotly report, run by Airflow.',
      problem: [
        'GoalFlow covers the full path from an API to a report: collect the data, move it, process it, store it and show it. It uses matches and standings from three football leagues.'
      ],
      diagram: [
        [
          { title: 'API-Football', text: 'Matches and standings for 3 leagues' }
        ],
        [{ title: 'Kafka', text: 'Two topics: matches-raw and standings-raw' }],
        [
          {
            title: 'PySpark batch job',
            text: 'Validates the data and computes metrics'
          }
        ],
        [{ title: 'PostgreSQL', text: 'Matches, standings and team metrics' }],
        [{ title: 'HTML report', text: 'Three Plotly charts' }]
      ],
      diagramNote:
        'Airflow runs three steps once a day, in this order: producer, Spark job, report. Everything runs in Docker Compose.',
      decisions: [
        {
          title: 'Batch, not streaming',
          text: 'Kafka sits between the producer and Spark, but Spark reads the topics as a batch. One run a day is enough for this data.'
        },
        {
          title: 'Check the data before writing it',
          text: 'Pydantic checks each match in the producer. Pandera checks the columns and types in the Spark job. If the check fails, the job stops.'
        },
        {
          title: 'Update matches instead of adding them again',
          text: 'Matches go to a staging table first, then into the main table by match ID. If a match is already there, its score and status are updated.'
        },
        {
          title: 'Respect the API limits',
          text: 'The producer retries server errors and waits longer each time. If the API says the limit is reached, it skips that request.'
        }
      ],
      limits: [
        'The season is fixed to 2024 in the code.',
        'Each run fetches only the last 10 finished matches per league.',
        'Spark reads the topics from the start on every run, so old standings are processed again.',
        'It runs on one machine with Docker Compose.'
      ]
    }
  },
  {
    slug: 'uniecosync-ai',
    title: 'UniEcoSync AI',
    kind: 'Built for the IEEE TechResolve Challenge 3.0',
    size: 'small',
    summary:
      'A prototype for reporting problems on a campus, with an Android screen to take a photo and a Spring Boot API to store the report.',
    tools: ['Java', 'Android', 'Spring Boot', 'H2'],
    repo: 'https://github.com/Mohamed-Chaari/UniEcoSync_AI',
    page: {
      description:
        'A campus issue reporting prototype for the IEEE TechResolve Challenge 3.0, with an Android app and a Spring Boot API.',
      problem: [
        'The challenge project was about saving energy and resources on a campus. This part lets a student report a problem, such as a water leak, with a photo and a short text.'
      ],
      diagram: [
        [{ title: 'Android app', text: 'Takes a photo and a description' }],
        [
          {
            title: 'Spring Boot API',
            text: 'Receives the report and gives it a category'
          }
        ],
        [{ title: 'H2 database', text: 'Stores the report in memory' }]
      ],
      diagramNote:
        'This is the design of the current version. The app and the API still have to be connected, see Limits.',
      decisions: [
        {
          title: 'Moved to Java',
          text: 'The first version used FastAPI, Expo and Firebase. The current one uses Spring Boot and a native Android screen.'
        },
        {
          title: 'In-memory database',
          text: 'H2 starts with the API, so there is no database to install.'
        }
      ],
      limits: [
        'The AI step is simulated in the current version: every report gets the same category.',
        'H2 runs in memory, so the reports are lost when the server stops.',
        'The Android app still calls the address of the first API, so the two parts are not connected yet.'
      ]
    }
  }
];

export type ProjectWithPage = Project & { page: ProjectPage };

export const projectsWithPage = projects.filter(
  (project): project is ProjectWithPage => project.page !== undefined
);
