export const KNOWLEDGE_CATEGORIES = [
  "Career Guidance",
  "Psychometric Assessments",
  "After Class 10",
  "After Class 12",
  "Higher Education",
  "Overseas Education",
  "Parenting",
  "Student Wellbeing",
  "Emerging Careers",
] as const;

export type KnowledgeCategory = (typeof KNOWLEDGE_CATEGORIES)[number];

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: KnowledgeCategory;
  readingTime: string;
  publishedAt: string;
  tags: string[];
  featured?: boolean;
  isDraft: boolean; // Flagged for founder editorial review before launch
  relatedService: {
    label: string;
    href: string;
  };
  sections: ArticleSection[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "how-to-approach-stream-selection-after-class-10",
    title: "How to Approach Stream Selection After Class 10 Without Panic",
    excerpt:
      "Moving past marks-only stereotypes toward a balanced view of aptitude, subject curiosity, workload tolerance and long-term eligibility.",
    category: "After Class 10",
    readingTime: "4 min read",
    publishedAt: "2026-02-12",
    tags: ["Class 10", "Stream Selection", "CBSE", "ICSE", "Subject Combinations"],
    featured: true,
    isDraft: true,
    relatedService: {
      label: "Explore Career Counselling",
      href: "/career-counselling",
    },
    sections: [
      {
        id: "beyond-board-scores",
        heading: "Why Board Scores Alone Are an Incomplete Guide",
        paragraphs: [
          "Every spring, families across India face the familiar crossroads after Class 10: Science, Commerce or Humanities—and increasingly, blended subject combinations across CBSE, ICSE, IB and State boards. A common trap is letting a single pre-board or board percentage dictate the next decade of study.",
          "High marks in a subject confirm past effort and recall under familiar exam patterns, yet they do not always reveal whether a teenager enjoys abstract problem-solving, thrives in analytical writing, or feels drained by heavy numerical memorisation. Conversely, a modest score caused by temporary stress or weak foundational teaching can prematurely close a genuine strength.",
        ],
      },
      {
        id: "four-lenses",
        heading: "Four Practical Lenses for Stream Clarity",
        paragraphs: [
          "A calmer way forward is to evaluate four distinct inputs together: cognitive aptitude (how effortlessly a student processes spatial, verbal or quantitative reasoning), enduring interests (what topics spark voluntary curiosity), learning style and resilience, and university prerequisite rules.",
          "For example, many students assume Mathematics is only for engineering, yet Applied or Core Mathematics opens critical doors in economics, data analytics, psychology research, finance and architecture. Checking entrance eligibility early prevents unpleasant surprises in Class 12.",
        ],
      },
      {
        id: "constructive-family-conversation",
        heading: "Turning Family Conversations Into Collaborative Planning",
        paragraphs: [
          "Teenagers often hesitate to share uncertainty when they fear disappointing parents or falling behind peers. Starting with open-ended curiosity—asking which subjects feel energising versus exhausting—shifts the conversation from prestige toward genuine fit.",
          "When uncertainty persists, a structured psychometric assessment paired with a psychologist-led interpretation session offers an objective, neutral starting point for both student and parents.",
        ],
      },
    ],
  },
  {
    slug: "understanding-psychometric-career-assessments",
    title: "What a Psychometric Career Assessment Actually Measures (and What It Does Not)",
    excerpt:
      "A clear, grounded guide to aptitude, interests, personality and work values—and why human interpretation matters more than an automated PDF.",
    category: "Psychometric Assessments",
    readingTime: "5 min read",
    publishedAt: "2026-02-05",
    tags: ["Psychometric Testing", "Aptitude", "Interests", "Assessment Ethics"],
    isDraft: true,
    relatedService: {
      label: "Explore Psychometric Assessment",
      href: "/psychometric-assessment",
    },
    sections: [
      {
        id: "not-a-crystal-ball",
        heading: "An Input for Clarity, Never a Verdict",
        paragraphs: [
          "Parents and students sometimes arrive expecting a psychometric test to pronounce a single destiny—'You should become a software architect' or 'Medicine is your only option.' Ethical career psychology never operates that way.",
          "A well-designed psychometric assessment is an evidence-based mirror. It organises patterns in how a person thinks, prefers to work and finds motivation—offering structured data that informs decisions without replacing human agency, academic preparation or evolving life experience.",
        ],
      },
      {
        id: "four-core-pillars",
        heading: "The Four Pillars Evaluated",
        paragraphs: [
          "Comprehensive career profiling generally brings together four dimensions: Aptitude (observable potential across verbal, numerical, abstract and spatial reasoning), Interests (the environments and problem types that hold attention), Personality (energy orientation, structure preference and emotional response under pressure), and Work Values (autonomy, stability, creativity, service or leadership).",
          "Reading any single pillar in isolation can mislead. Strong quantitative aptitude paired with low interest in solitary routine work points in a very different direction from strong aptitude paired with investigative curiosity.",
        ],
      },
      {
        id: "why-interpretation-matters",
        heading: "Why One-to-One Debriefing Is Essential",
        paragraphs: [
          "Automated computer reports frequently list dozens of career titles without context. A trained counselling psychologist helps the student notice nuances: where scores sit close together, how school anxiety might affect timed tasks, and how family context shapes realistic next steps.",
        ],
      },
    ],
  },
  {
    slug: "choosing-between-india-and-abroad-after-class-12",
    title: "Studying in India vs Abroad After Class 12: Questions Every Family Should Ask First",
    excerpt:
      "Before comparing rankings or brochures, clarify academic readiness, curriculum fit, financial sustainability and personal independence.",
    category: "Overseas Education",
    readingTime: "5 min read",
    publishedAt: "2026-01-28",
    tags: ["Overseas Education", "Class 12", "India vs Abroad", "Readiness"],
    isDraft: true,
    relatedService: {
      label: "Explore Higher Education Planning",
      href: "/higher-education",
    },
    sections: [
      {
        id: "beyond-rankings",
        heading: "Looking Past Headline Rankings",
        paragraphs: [
          "Students completing Class 12 today have remarkable choice—from interdisciplinary Indian universities and national institutes to undergraduate programmes across the UK, USA, Canada, Australia, Europe and Asia. Yet decisions made solely around brand familiarity or peer momentum often lead to avoidable stress in the first year.",
          "Before shortlisting countries, families benefit from comparing curriculum structure: does the student thrive in an early-specialisation degree (common in India and the UK) or prefer broad liberal exploration before declaring a major?",
        ],
      },
      {
        id: "emotional-and-practical-readiness",
        heading: "Emotional Readiness and Independent Living",
        paragraphs: [
          "Transitioning to another country at seventeen or eighteen demands far more than academic grades. Managing daily routines, cultural adjustment, self-advocacy and periods of homesickness requires emotional maturity and realistic support networks.",
          "Similarly, staying in India for a strong undergraduate degree while building research depth, internships and self-direction—and considering international postgraduate study later—is often an equally strategic path.",
        ],
      },
      {
        id: "transparent-scope",
        heading: "Separating Career Guidance From Regulatory Processes",
        paragraphs: [
          "Effective planning separates unbiased course-and-career counselling from administrative or legal procedures. While career counselling focuses on academic fit, SOP reflection and application preparedness, any licensed immigration, visa-filing or financial advisory matters should always be handled by authorised third-party professionals.",
        ],
      },
    ],
  },
  {
    slug: "navigating-career-choices-after-class-12",
    title: "Navigating Course Selection After Class 12 When You Have Multiple Interests",
    excerpt:
      "How multidisciplinary students can turn broad curiosity into coherent undergraduate degrees instead of feeling forced into narrow silos.",
    category: "After Class 12",
    readingTime: "4 min read",
    publishedAt: "2026-01-20",
    tags: ["After Class 12", "Undergraduate Degrees", "Interdisciplinary"],
    isDraft: true,
    relatedService: {
      label: "Explore Career Counselling",
      href: "/career-counselling",
    },
    sections: [
      {
        id: "multipotential-dilemma",
        heading: "When Everything—or Nothing—Feels Clear",
        paragraphs: [
          "Many capable Class 12 students struggle not from a lack of ability, but because they enjoy disparate areas—perhaps biology and visual design, economics and psychology, or literature and technology.",
          "Trying to pick a single rigid label at seventeen creates unnecessary paralysis. A better question is: which foundational degree builds durable analytical skills while leaving room to combine your secondary strengths?",
        ],
      },
      {
        id: "mapping-degree-clusters",
        heading: "Thinking in Degree Clusters Instead of Single Job Titles",
        paragraphs: [
          "Undergraduate education works best as a launchpad, not a final destination. Exploring major-minor structures, honours degrees, applied sciences and liberal-studies options helps students anchor their primary strengths without abandoning curiosity.",
        ],
      },
      {
        id: "timeline-discipline",
        heading: "Balancing Entrance Preparation With Reflection",
        paragraphs: [
          "Because Indian and international application calendars overlap with board exams, mapping core options, backup degrees and entrance dates early reduces last-minute panic and preserves mental bandwidth for academics.",
        ],
      },
    ],
  },
  {
    slug: "parenting-through-career-and-board-exam-pressure",
    title: "Supporting Your Teenager Through Career Decisions Without Adding Pressure",
    excerpt:
      "Practical communication shifts that help parents stay anchored, listen deeply and partner with adolescents during pivotal academic years.",
    category: "Parenting",
    readingTime: "4 min read",
    publishedAt: "2026-01-14",
    tags: ["Parenting", "Adolescents", "Communication", "Board Exams"],
    isDraft: true,
    relatedService: {
      label: "Explore Student & Parent Services",
      href: "/student-parent-services",
    },
    sections: [
      {
        id: "care-vs-control",
        heading: "When Parental Concern Sounds Like Pressure",
        paragraphs: [
          "Most parents raise difficult career questions out of deep care and a desire for their child's financial and emotional security. Yet to an anxious sixteen-year-old, frequent reminders about competition or cousin comparisons can feel like conditional approval.",
          "Adolescents are simultaneously forming identity, managing social pressures and learning how to tolerate uncertainty. Creating psychological safety at home actually sharpens, rather than softens, academic accountability.",
        ],
      },
      {
        id: "questions-that-open-dialogue",
        heading: "Three Questions That Open Honest Dialogue",
        paragraphs: [
          "Instead of asking 'Have you decided your career yet?', try: 'Which school projects made you lose track of time recently?', 'What kind of work environment drains you fastest?', and 'What information do you feel is missing right now?'",
          "When parents separate their own unfulfilled ambitions from the child's temperament, teenagers become markedly more willing to take ownership of effort and planning.",
        ],
      },
    ],
  },
  {
    slug: "managing-exam-stress-and-academic-burnout",
    title: "Recognising Academic Burnout and Building Sustainable Exam Habits",
    excerpt:
      "Distinguishing healthy pre-exam alertness from chronic exhaustion—and grounded routines that protect both learning and wellbeing.",
    category: "Student Wellbeing",
    readingTime: "4 min read",
    publishedAt: "2026-01-08",
    tags: ["Exam Stress", "Wellbeing", "Study Habits", "Sleep"],
    isDraft: true,
    relatedService: {
      label: "Explore Student Wellbeing Counselling",
      href: "/student-parent-services",
    },
    sections: [
      {
        id: "when-effort-stalls",
        heading: "Why Longer Study Hours Stop Working",
        paragraphs: [
          "Students preparing for board or competitive examinations often respond to rising anxiety by cutting sleep, dropping physical movement and staring at textbooks late into the night. Unfortunately, sleep deprivation directly impairs memory consolidation and emotional regulation.",
          "Signs of burnout include persistent irritability, brain fog despite long hours, dread around once-enjoyed subjects and physical fatigue.",
        ],
      },
      {
        id: "sustainable-study-rhythm",
        heading: "Practical Shifts for Calmer Preparation",
        paragraphs: [
          "Replacing marathon passive reading with focused 45-to-50-minute active recall blocks, scheduled micro-breaks, consistent wake times and realistic weekly revision goals restores a sense of agency.",
          "If persistent emotional distress interferes with daily functioning, speaking with a qualified counselling psychologist—and seeking clinical support where needed—is a proactive, healthy step.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-career-guidance-plan-effective",
    title: "Why Career Guidance Is a Process, Not a One-Hour Conversation",
    excerpt:
      "Moving from hurried last-minute advice to a reflective cycle of self-awareness, structured exploration and calm iteration.",
    category: "Career Guidance",
    readingTime: "4 min read",
    publishedAt: "2025-12-22",
    tags: ["Career Planning", "Process", "Reflection", "Roadmap"],
    isDraft: true,
    relatedService: {
      label: "See Our 7-Step Process",
      href: "/our-process",
    },
    sections: [
      {
        id: "acknowledge-reflect-strive",
        heading: "Acknowledge, Reflect and Strive",
        paragraphs: [
          "Meaningful career decisions rarely emerge from a single fifteen-minute conversation at an admission fair. At ARS Wellness Center, guidance follows a deliberate rhythm: Acknowledge where the learner stands today, Reflect on evidence from profile and psychometric insights, and Strive toward a structured roadmap.",
        ],
      },
      {
        id: "living-roadmap",
        heading: "Treating a Roadmap as a Living Document",
        paragraphs: [
          "A strong career plan balances commitment with adaptability. Setting clear academic milestones for the next 12 to 24 months—while scheduling periodic follow-up reviews as interests mature—keeps students purposeful without locking them into rigid anxiety.",
        ],
      },
    ],
  },
  {
    slug: "evaluating-higher-education-fit-beyond-brand-names",
    title: "Evaluating Higher Education Fit: Curriculum, Pedagogy and Outcomes",
    excerpt:
      "A practical checklist for comparing Indian and international universities on what actually shapes a student's four-year experience.",
    category: "Higher Education",
    readingTime: "5 min read",
    publishedAt: "2025-12-15",
    tags: ["Higher Education", "University Shortlisting", "Curriculum", "SOP"],
    isDraft: true,
    relatedService: {
      label: "Explore Higher Education Services",
      href: "/higher-education",
    },
    sections: [
      {
        id: "looking-inside-the-syllabus",
        heading: "Read the Actual Semester-by-Semester Syllabus",
        paragraphs: [
          "Two degrees with identical titles—such as BSc Psychology, BBA or Computer Science—can differ dramatically across universities. One may emphasise quantitative research methods and laboratory work, while another focuses on theoretical essays or applied projects.",
          "Inspecting core modules, elective flexibility, faculty research areas and internship integration reveals far more than marketing slogans.",
        ],
      },
      {
        id: "balanced-shortlist",
        heading: "Building a Balanced Shortlist",
        paragraphs: [
          "Whether applying across Indian central/private universities or overseas institutions, a resilient shortlist pairs aspirational choices with well-matched target and foundational options—aligned with academic trajectory and family budget.",
        ],
      },
    ],
  },
  {
    slug: "preparing-students-for-emerging-interdisciplinary-careers",
    title: "Preparing Young Learners for Emerging & Interdisciplinary Careers",
    excerpt:
      "Why foundational human skills—critical thinking, ethical judgment, communication and adaptability—matter more than chasing hype cycles.",
    category: "Emerging Careers",
    readingTime: "4 min read",
    publishedAt: "2025-12-06",
    tags: ["Emerging Careers", "Life Skills", "Future Readiness", "Interdisciplinary"],
    isDraft: true,
    relatedService: {
      label: "Explore School & College Programmes",
      href: "/schools-colleges",
    },
    sections: [
      {
        id: "beyond-buzzwords",
        heading: "Looking Past Short-Lived Career Buzzwords",
        paragraphs: [
          "Technology and global industries evolve faster than university syllabi. Fields such as sustainability science, computational biology, human-centred design, behavioural economics, policy analytics and educational technology blend traditional disciplines in new ways.",
          "Chasing a trend without building solid disciplinary roots leaves students vulnerable when tools shift.",
        ],
      },
      {
        id: "durable-capabilities",
        heading: "Investing in Durable Human Capabilities",
        paragraphs: [
          "Alongside domain knowledge, 21st-century readiness rests on clear written and spoken communication, emotional resilience, collaborative problem-solving and self-directed learning—capabilities schools and families can nurture from middle school onward.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  category: KnowledgeCategory,
  limit = 3
): KnowledgeArticle[] {
  const sameCategory = KNOWLEDGE_ARTICLES.filter(
    (a) => a.slug !== currentSlug && a.category === category
  );
  const others = KNOWLEDGE_ARTICLES.filter(
    (a) => a.slug !== currentSlug && a.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
