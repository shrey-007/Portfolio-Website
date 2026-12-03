export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  metrics: string[];
  bullets: string[];
  stack: string[];
}

export interface ProjectPillar {
  id: string;
  label: string;
  title: string;
  metric: string;
  points: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Shrey Saxena',
  title: 'Software Development Engineer & Author',
  location: 'Bengaluru, India',
  origin: 'IIIT Jabalpur · CSE ’26',
  email: 'shreylives007@gmail.com',
  phone: '+91 9399531109',
  phoneHref: 'tel:+919399531109',
  linkedin: 'https://www.linkedin.com/in/shrey-saxena-a5aaa926b/',
  github: 'https://github.com/shrey-007',
  headline: 'Building resilient systems by day. Writing human thrillers by night.',
  intro:
    'I am a Software Development Engineer at LetsTransport and a Computer Science graduate from IIIT Jabalpur. Outside production backends and AI automation pipelines, I write literary fiction—my debut medical thriller, Am I a Good Mother?, is set in the very city where I spent four years studying engineering.',
};

export const HERO_METRICS = [
  { value: '66.7%', label: 'Messaging cost cut via WhatsApp API migration', accent: 'pine' as const },
  { value: '48,000+', label: 'Words written in Am I a Good Mother?', accent: 'crimson' as const },
  { value: '95%', label: 'Accuracy on ML movie recommendation engine', accent: 'pine' as const },
  { value: '9.0+', label: 'GPA across two consecutive IIIT semesters', accent: 'crimson' as const },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Development Engineer',
    company: 'LetsTransport',
    location: 'Bengaluru, Karnataka',
    period: 'July 2026 – Present',
    summary:
      'Architecting AI-assisted WhatsApp automation, messaging infrastructure migrations, and cloud secret security for logistics operations.',
    metrics: ['66.7% Cost Reduction', 'Gemini Vision OCR', 'Google Secret Manager'],
    bullets: [
      'Building an AI-powered WhatsApp insurance bot that enables users to submit RC documents via chat, automatically verifies and extracts vehicle information using Gemini Vision, and retrieves real-time insurance policy quotes, reducing manual onboarding effort.',
      'Migrated messaging infrastructure from Twilio to the WhatsApp Business API, reducing supply-side communication costs by 66.7%.',
      'Migrated application secrets from Kubernetes to Google Secret Manager, strengthening security posture and centralizing secret lifecycle management.',
    ],
    stack: ['Gemini Vision', 'WhatsApp Business API', 'Google Secret Manager', 'Kubernetes', 'Backend APIs'],
  },
  {
    role: 'Software Engineering Intern',
    company: 'LetsTransport',
    location: 'Bengaluru, Karnataka',
    period: 'December 2025 – July 2026',
    summary:
      'Delivered pricing logic, mobile deep-linking growth improvements, and WhatsApp-to-trip backend workflows.',
    metrics: ['+5% App Usage', 'Surge Pricing', 'Trip Pipelines'],
    bullets: [
      'Worked on Surge Pricing systems to balance supply and pricing during peak hours and high-demand windows.',
      'Implemented deep linking and a live tracking screen, increasing the number of users actively using the app by 5%.',
      'Built backend workflows for WhatsApp-driven logistics automation, converting WhatsApp inputs into automated trip pipelines to reduce manual operations effort and improve processing speed.',
    ],
    stack: ['Surge Pricing', 'Deep Linking', 'Tracking UI', 'WhatsApp Automation', 'Trip Pipelines'],
  },
];

export const FEATURED_PROJECT = {
  title: 'AI Movie Recommendation & Streaming Website',
  subtitle: 'Full-stack ML-driven recommendation engine and chunked video streaming platform with production CI/CD & observability.',
  githubUrl: 'https://github.com/shrey-007',
  stack: [
    'Spring Boot',
    'Docker',
    'AWS',
    'RabbitMQ',
    'MongoDB',
    'OAuth2',
    'Spring Security',
    'Jenkins',
    'SonarQube',
    'Splunk',
    'AWS CloudWatch',
    'JUnit & Mockito',
  ],
  pillars: [
    {
      id: 'ml-api',
      label: 'ML & API',
      title: 'Recommendation Engine & Core REST Service',
      metric: '95% Accuracy · 500+ req/day',
      points: [
        'Trained a machine learning model on a dataset of 5,000+ movies, achieving 95% accuracy predicting personalized recommendations from watch history.',
        'Built a RESTful API serving 500+ requests/day, integrated directly into a Spring Boot dashboard.',
        'Persisted movie metadata in MongoDB and validated core logic with 10+ unit tests using JUnit and Mockito.',
      ],
    },
    {
      id: 'streaming',
      label: 'Performance',
      title: 'Async Messaging & Chunked Video Streaming',
      metric: '-40% Latency · -30% Buffering',
      points: [
        'Decoupled asynchronous API calls with RabbitMQ, cutting response times by 40%.',
        'Optimized chunked video streaming delivery, reducing playback buffering time by 30%.',
      ],
    },
    {
      id: 'security',
      label: 'Observability',
      title: 'Security, Structured Logging & Alerting',
      metric: '500MB+/day Logs · 5+ Alarms',
      points: [
        'Secured authentication and authorization flows with OAuth2 and Spring Security.',
        'Engineered SLF4J and Log4j pipelines handling 500MB+ daily logs, integrated with Splunk for monitoring and root-cause analysis.',
        'Configured AWS CloudWatch health tracking with 5+ proactive operational alarms.',
      ],
    },
    {
      id: 'devops',
      label: 'DevOps',
      title: 'CI/CD Automation, Quality & Cloud Scale',
      metric: '90%+ Coverage · Auto Scaling',
      points: [
        'Containerized dependencies with Docker and automated build/release workflows using shell scripting and Jenkins pipelines.',
        'Enforced code quality gates with SonarQube, achieving 90%+ test coverage.',
        'Deployed on AWS with Auto Scaling groups behind a Load Balancer for high availability during traffic spikes.',
      ],
    },
  ] as ProjectPillar[],
};

export const EDUCATION = {
  institution: 'Indian Institute of Information Technology, Jabalpur',
  shortName: 'IIIT Jabalpur',
  location: 'Madhya Pradesh, India',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: 'November 2022 – May 2026',
  gpa: '8.4 / 10',
  achievements: [
    'Maintained a GPA of 9.0+ across two consecutive semesters.',
    'Earned an A+ grade in Data Structures, Object-Oriented Programming (OOPs), and Database Management Systems (DBMS).',
    'Earned an A grade in Operating Systems and Computer Networks.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'Go', 'JavaScript', 'SQL', 'C++', 'C', 'Node.js', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      'Spring Boot',
      'Spring Security',
      'Hibernate',
      'React',
      'Express',
      'RabbitMQ',
      'J2EE / Jakarta EE',
      'Thymeleaf',
      'JUnit',
      'Mockito',
      'SLF4J',
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      'Amazon Web Services (AWS)',
      'Google Cloud',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'SonarQube',
      'AWS CloudWatch',
      'Splunk',
    ],
  },
  {
    category: 'Databases & Tools',
    items: ['MySQL', 'MongoDB', 'Redis', 'H2', 'Git', 'GitHub', 'Postman', 'IntelliJ'],
  },
];

export const BOOK = {
  title: 'Am I a Good Mother?',
  author: 'Shrey Saxena',
  genre: 'Literary Medical Thriller · Set in Central India',
  wordCount: '~48,000 words',
  setting: 'Jabalpur & Indore, Madhya Pradesh',
  coverImage: '/images/am-i-a-good-mother-cover.png',
  hook: 'In Jabalpur, mothers touch her feet. In the operating theatre, her pulse never rises.',
  logline:
    'Some lives are saved on the table. Some truths arrive too late.',
  synopsis: [
    'Dr. Deepa Shrivastava has delivered four thousand babies and built a hospital empire—but she was never there when her own daughter needed her. When Shraddha calls from Indore, pregnant again, Deepa sees one last chance to bring her home to the Civil Lines bungalow and stay close while there is still time.',
    'Then a November rain tears the night open. Blood on a Persian rug. A screaming ambulance. An operating theatre soaked in crimson. The city that worshipped Dr. Deepa turns overnight into a mob with microphones.',
    'Trials, headlines, and the weight of a mother’s guilt follow. Science may clear her name; the house cannot. Years pass in a mansion that still smells of lilies and loss—until her granddaughter knocks at the gate, bearing questions a widowed father forbade her to ask.',
  ],
  highlights: [
    'High-stakes obstetric drama and hospital realism',
    'Mother–daughter and grandmother–granddaughter bonds under pressure',
    'Courtroom and CID investigation without a neat happy ending',
    'A story where the most trusted people in the room are not the safest',
  ],
  chapters: [
    'Chapter 1: The Hands That Built, The Hands That Bled',
    'Chapter 2: The Gallows of Guilt',
    'Chapter 3: The Architecture of Emptiness',
    'Chapter 4: The Anatomy of Absolution',
    'Chapter 5: The Thread of Return',
    'Chapter 6: The Fragile Eden',
    'Chapter 7: The Second Eclipse',
    'Chapter 8: The Harvest of Ash',
    'Chapter 9: The Anatomy of an Anomaly',
    'Chapter 10: The Paper Trail to Pithampur',
    'Chapter 11: The Auditor’s Gospel',
    'Chapter 12: The Word Glad',
    'Chapter 13: The Hands That Were Never Hers',
  ],
  excerptTitle: 'Chapter 1: The Hands That Built, The Hands That Bled',
  excerptParagraphs: [
    'In the central Indian town of Jabalpur, people believed that Dr. Deepa’s hands belonged to God before they belonged to her.',
    'For thirty-two years, those hands had caught more than four thousand newborn souls as they slipped into the world—screaming, vernix-slicked, and desperate for air. In the crowded outpatient corridors of Aashirwad Maternity & Surgical Nursing Home, mothers touched her feet as if she held the master key to destiny itself. Her fingers were long, unadorned, and permanently scrubbed with the sharp, clinical bite of chlorhexidine; they never wore gold rings or bright red nail polish. In the operating theatre, under the blinding gaze of twin halogen lamps, those hands moved with the effortless grace of a master sitarist. When a mother hemorrhaged, when an umbilical cord choked an unborn throat, when the monitors screamed in panic, Dr. Deepa’s pulse remained a steady, unflinching sixty beats a minute.',
    'Nothing rattled her. Or so the town believed.',
    'Yet those steady hands had been forged through decades of relentless, unapologetic ambition. Deepa had not inherited her reputation; she had wrestled it out of the dusty, conservative lanes of Bina—a small railway junction town in Madhya Pradesh where daughters were viewed as liabilities to be married off before twenty. Her father had been a modest head clerk in the Indian Railways, counting coins at the end of every month. But Deepa had had an insatiable hunger. She did not want a quiet domestic life inside four walls; she wanted a life with gravity. She wanted the large bungalow in the Civil Lines, the imported sedan, the respect of men who usually looked down on women, and the financial empire of her own multi-speciality hospital.',
    'She earned every rupee of it with sleepless brilliance. She topped her medical entrance exams, burned kerosene lamps through freezing winters, survived grueling thirty-six-hour residency shifts in government hospital wards running red with betel-nut spit and poverty, and rose to become the most sought-after obstetrician and gynecologist in the Mahakoshal region.',
    'She had given the world everything. But in doing so, she had stolen time from the only person who mattered most: her daughter, Shraddha.',
  ],
};
