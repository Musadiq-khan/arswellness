// Central brand configuration and clearly flagged editable/CONFIRM items.
// Every placeholder or unverified metric is marked so the owner can review before launch.

export const SITE_CONFIG = {
  name: "ARS Wellness Center",
  shortName: "ARS Wellness",
  tagline: "Acknowledge, Reflect and Strive for a Greater Self.",
  closingLine: "Empowering Young Minds to Discover, Decide and Design Their Future.",
  city: "Bengaluru",
  region: "Karnataka",
  country: "India",
  locationDisplay: "Bengaluru, Karnataka, India",
  consultationMode: "Online & in-person consultations",
  phoneDisplay: "+91 93411 44416",
  phoneHref: "tel:+919341144416",
  whatsappNumber: "919341144416",
  email: "arswellnesscenter@gmail.com", // Verify no-space spelling with owner
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://arswellnesscenter.com",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  mapsEmbedUrl: process.env.NEXT_PUBLIC_MAPS_EMBED_URL || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",

  // Editable placeholders — confirm with business owner before launch
  placeholders: {
    officeHours: "[Add office hours — e.g., Tue–Sat, 10:00 AM – 6:30 PM IST, by appointment]",
    addressDetail: "[Add consultation studio address / neighbourhood in Bengaluru]",
    crisisHelpline:
      "[Confirm local helpline — e.g., Tele-MANAS: 14416 / 1800-891-4416 (24×7 Government of India Mental Health Helpline), Kiran: 1800-599-0019]",
    feeNote: "Consultation and programme fees are shared after the initial discovery conversation.", // [CONFIRM WITH CLIENT]
  },

  // Social links — automatically hidden in UI if empty
  socials: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  },
} as const;

export const FOUNDER_INFO = {
  name: "Saba Tasneem Ali",
  designations: [
    "Counselling Psychologist",
    "Certified Career Coach",
    "International Career Coach",
    "Overseas Education Consultant",
  ],
  shortTitle: "Counselling Psychologist & International Career Coach",
  experienceYears: 19,
  experienceDisplay: "19+",
  bioSummary:
    "A mental health and career guidance professional with 19+ years of experience in empowering students, parents and young adults to make informed, confident and future-ready choices.",
  credentials: [
    "MSc – Counselling Psychology",
    "B.Ed. – Bachelor of Education",
    "BA – Psychology",
    "Certified Career Counsellor",
    "International Career Coach (ICC Certified)",
    "Member – Counsellor Council of India (CCI)",
  ],
  expertise: [
    "Career Guidance & Planning",
    "Psychometric Assessment & Career Profiling",
    "Counselling & Mental Wellbeing",
    "Overseas Education & Global Career Pathways",
  ],
  // Editable philosophy quote placeholder — replace with client's own words when supplied
  philosophyQuote: {
    text: "[Editable quote — Replace with Saba Tasneem Ali's personal quote on career clarity and student wellbeing]",
    isPlaceholder: true,
  },
} as const;

export interface ImpactMetric {
  id: string;
  value?: number;
  suffix?: string;
  displayLabel: string;
  caption: string;
  confirmRequired: boolean;
  confirmNote?: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "experience",
    value: 19,
    suffix: "+",
    displayLabel: "19+ Years",
    caption: "Years of experience in counselling psychology and career guidance",
    confirmRequired: false,
  },
  {
    id: "students",
    value: 1000,
    suffix: "+",
    displayLabel: "1,000+",
    caption: "Students & families guided",
    // CONFIRM WITH CLIENT before final launch
    confirmRequired: true,
    confirmNote: "CONFIRM WITH CLIENT: Verify '1,000+ students & families guided' figure from poster",
  },
  {
    id: "institutions",
    displayLabel: "Schools & Colleges",
    caption: "Collaborated with leading schools & colleges",
    // CONFIRM WITH CLIENT before final launch
    confirmRequired: true,
    confirmNote: "CONFIRM WITH CLIENT: Verify 'Collaborated with leading schools & colleges' phrasing",
  },
  {
    id: "modes",
    displayLabel: "Online & In-Person",
    caption: "Accessible across Bengaluru, India and globally",
    confirmRequired: false,
  },
];

export const CORE_SERVICES = [
  {
    slug: "/career-counselling",
    title: "Career Exploration & Stream Selection",
    shortDesc:
      "Structured clarity for Class 8–12 students, undergraduates and young adults navigating streams, subjects and emerging careers.",
    icon: "compass",
  },
  {
    slug: "/psychometric-assessment",
    title: "Psychometric Assessment & Report Interpretation",
    shortDesc:
      "Age-appropriate assessments measuring aptitude, personality, interests and work values, paired with one-to-one debriefing.",
    icon: "radar",
  },
  {
    slug: "/student-parent-services",
    title: "Personal, Academic & Emotional Wellbeing",
    shortDesc:
      "Calm, confidential psychological counselling for study focus, exam anxiety, transitions and adolescent resilience.",
    icon: "heart-handshake",
  },
  {
    slug: "/student-parent-services#parents",
    title: "Parent Workshops & Guidance",
    shortDesc:
      "Equipping parents with evidence-based perspective on adolescent development, career choices and supportive communication.",
    icon: "users",
  },
  {
    slug: "/higher-education",
    title: "Overseas Education Counselling",
    shortDesc:
      "Thoughtful shortlisting, SOP/CV refinement and application guidance across Indian and global higher-education pathways.",
    icon: "globe",
  },
  {
    slug: "/schools-colleges",
    title: "21st-Century & Life Skills",
    shortDesc:
      "Communication, resilience, leadership and future-readiness workshops for students and academic institutions.",
    icon: "sparkles",
  },
] as const;

export const WHY_CHOOSE_ARS = [
  {
    title: "Evidence-Based, Student-Centred Approach",
    description:
      "Every engagement begins with listening to the student's individual profile, strengths and pace—never a one-size-fits-all template.",
  },
  {
    title: "Psychological Insight + Industry Expertise",
    description:
      "Led by a Counselling Psychologist and ICC Certified Career Coach, uniting emotional readiness with realistic career pathways.",
  },
  {
    title: "Scientific, Age-Appropriate Assessments",
    description:
      "Structured psychometric tools chosen for the student's grade and stage, interpreted carefully as one informed input among several.",
  },
  {
    title: "Support for Students, Parents & Educators",
    description:
      "Aligned conversations that bridge student aspirations, parent expectations and institutional academic structures.",
  },
  {
    title: "Indian & Global Higher-Education Pathways",
    description:
      "Coherent guidance across premier Indian universities, entrance ecosystems and international study destinations.",
  },
  {
    title: "Customisable Institutional Programmes",
    description:
      "Modular workshops, testing cohorts and year-long career frameworks tailored to each school or college's calendar.",
  },
] as const;

export const SCHOOL_PROGRAMMES = [
  {
    id: "career-guidance",
    title: "Comprehensive Career Guidance Programmes (Classes VIII–XII)",
    audience: "Students across middle and senior school stages",
    format: "Multi-session cohorts, annual roadmaps or stage-wise modules",
    objective:
      "Build structured career literacy early—moving from broad awareness in Class VIII to stream clarity in Class X and university readiness in Class XII.",
  },
  {
    id: "psychometric-testing",
    title: "Psychometric Testing & Career Mapping",
    audience: "School & college student cohorts (age-appropriate batteries)",
    format: "Guided assessment administration + structured debriefing",
    objective:
      "Deploy scientific, reliable and age-appropriate psychometric tools to map aptitude, interests, personality and values into actionable next steps.",
  },
  {
    id: "higher-ed-pathways",
    title: "Career Awareness & Higher Education Pathways",
    audience: "Classes XI–XII and undergraduate students",
    format: "Seminars, stream-specific clinics and pathway briefings",
    objective:
      "Demystify emerging interdisciplinary careers, entrance timelines and admission routes across India and international destinations.",
  },
  {
    id: "parent-engagement",
    title: "Parent Engagement Sessions",
    audience: "Parent bodies (PTA) and family orientations",
    format: "Interactive town halls and Q&A workshops",
    objective:
      "Address adolescent development, collaborative career decision-making and supporting student mental health without undue pressure.",
  },
  {
    id: "life-skills",
    title: "Life Skills & Future-Readiness Workshops",
    audience: "Secondary, senior-secondary and college learners",
    format: "Interactive experiential workshops (on-campus or hybrid)",
    objective:
      "Strengthen communication, resilience, critical reflection, leadership and adaptability for modern academic and workplace environments.",
  },
  {
    id: "mental-health",
    title: "Mental Health & Wellbeing Sessions",
    audience: "Students preparing for board/competitive milestones & faculty",
    format: "Guided wellbeing workshops and stress-management clinics",
    objective:
      "Provide practical strategies for stress management, examination readiness, emotional balance and healthy study habits.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Initial Consultation",
    shortDesc: "Understanding academic context, questions and family goals.",
    whatHappens:
      "An introductory conversation with the student and parents (or institutional coordinator) to clarify concerns, current academic stage and expectations.",
    whatYouReceive: "Clear scope recommendation and readiness checklist.",
    durationPlaceholder: "[Editable duration — e.g. 30–45 mins]",
  },
  {
    step: 2,
    title: "Student Profile Evaluation",
    shortDesc: "Reviewing academic history, interests, strengths and wellbeing.",
    whatHappens:
      "Structured intake covering scholastic patterns, co-curricular engagement, learning preferences, personal motivations and stressors.",
    whatYouReceive: "Comprehensive learner profile summary.",
    durationPlaceholder: "[Editable duration — intake form + review]",
  },
  {
    step: 3,
    title: "Psychometric Assessment",
    shortDesc: "Age-appropriate evaluation across four core dimensions.",
    whatHappens:
      "Completion of scientifically validated, age-appropriate assessments covering Aptitude, Personality, Interests and Work Values.",
    whatYouReceive: "Standardised psychometric profile report.",
    durationPlaceholder: "[Editable duration — typically 60–90 mins]",
  },
  {
    step: 4,
    title: "Assessment Report Interpretation",
    shortDesc: "One-to-one psychologist-led debriefing and reflection.",
    whatHappens:
      "Saba Tasneem Ali walks the student and parents through patterns in the report—explaining strengths, growth areas and nuances without reductive labels.",
    whatYouReceive: "Annotated interpretation insights and joint clarity.",
    durationPlaceholder: "[Editable duration — 60 mins]",
  },
  {
    step: 5,
    title: "Career Exploration",
    shortDesc: "Evaluating fitting streams, courses and emerging roles.",
    whatHappens:
      "Guided exploration of compatible academic streams, interdisciplinary subjects, degree pathways and emerging career landscapes in India and abroad.",
    whatYouReceive: "Shortlisted career and study options with rationale.",
    durationPlaceholder: "[Editable duration — 45–60 mins]",
  },
  {
    step: 6,
    title: "Personalised Roadmap",
    shortDesc: "Actionable milestones for subjects, applications and skills.",
    whatHappens:
      "Synthesising assessment insights and exploration into a clear, realistic action plan covering subject choices, skill building and higher-education timelines.",
    whatYouReceive: "Written personalised career & academic roadmap.",
    durationPlaceholder: "[Editable duration — delivered post-session]",
  },
  {
    step: 7,
    title: "Follow-Up Guidance",
    shortDesc: "Periodic check-ins as exams, choices and applications evolve.",
    whatHappens:
      "Scheduled review touchpoints to recalibrate milestones after board results, entrance outcomes or evolving student interests.",
    whatYouReceive: "Ongoing decision support and milestone adjustments.",
    durationPlaceholder: "[Editable duration — scheduled check-ins]",
  },
] as const;

export interface PlaceholderTestimonial {
  id: string;
  roleLabel: string;
  context: string;
  quote: string;
  isPlaceholder: true;
}

export const PLACEHOLDER_TESTIMONIALS: PlaceholderTestimonial[] = [
  {
    id: "placeholder-1",
    roleLabel: "[Add verified parent name & city]",
    context: "Class 10 Stream Selection & Psychometric Assessment",
    quote:
      "[Add verified testimonial — Verified parent and student reviews will appear here once written consent is recorded.]",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    roleLabel: "[Add verified student name & grade/course]",
    context: "Higher Education Planning (India & Abroad)",
    quote:
      "[Add verified testimonial — Space reserved for an authentic student reflection on career exploration and course shortlisting.]",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    roleLabel: "[Add verified school principal / coordinator]",
    context: "Institutional Career Guidance Programme",
    quote:
      "[Add verified testimonial — Space reserved for a consented review from a partner school or college administrator.]",
    isPlaceholder: true,
  },
];

export const CERTIFICATES_PLACEHOLDERS = [
  {
    id: "cert-msc",
    title: "MSc – Counselling Psychology",
    subtitle: "Credential scan pending upload",
    status: "TODO: Add scanned credential image",
  },
  {
    id: "cert-bed",
    title: "B.Ed. – Bachelor of Education",
    subtitle: "Credential scan pending upload",
    status: "TODO: Add scanned credential image",
  },
  {
    id: "cert-icc",
    title: "International Career Coach (ICC Certified)",
    subtitle: "Credential scan pending upload",
    status: "TODO: Add scanned credential image",
  },
  {
    id: "cert-cci",
    title: "Member – Counsellor Council of India (CCI)",
    subtitle: "Membership credential pending upload",
    status: "TODO: Add scanned credential image",
  },
] as const;
