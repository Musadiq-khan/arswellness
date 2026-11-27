export interface FAQItem {
  id: string;
  category:
    | "About ARS"
    | "Psychometric Assessments"
    | "Career Counselling"
    | "Higher Education"
    | "Parents & Students"
    | "Schools & Colleges"
    | "Booking & Fees";
  question: string;
  answer: string;
  showOnHome?: boolean;
}

export const FAQS: FAQItem[] = [
  {
    id: "home-1",
    category: "About ARS",
    question: "How is ARS Wellness Center different from an admissions agency or generic coaching centre?",
    answer:
      "ARS Wellness Center is a psychology-led career guidance practice headed by Saba Tasneem Ali (MSc Counselling Psychology, ICC Certified International Career Coach, Member CCI). Guidance starts with understanding the learner's aptitude, interests, personality, values and emotional readiness—rather than pushing pre-packaged universities or commercial courses.",
    showOnHome: true,
  },
  {
    id: "home-2",
    category: "Psychometric Assessments",
    question: "Does a psychometric assessment tell my child the single 'right' career?",
    answer:
      "No. An assessment informs decisions; it does not decide your future or guarantee an outcome. At ARS, scientific, age-appropriate assessments serve as one structured input alongside academic history, family context and one-to-one psychologist interpretation.",
    showOnHome: true,
  },
  {
    id: "home-3",
    category: "Career Counselling",
    question: "What is the ideal class or stage to begin career guidance?",
    answer:
      "Students benefit from structured career awareness starting in Classes VIII–IX, stream and subject clarity in Class X, and course/university mapping in Classes XI–XII. Undergraduates and young adults navigating transitions or postgraduate choices also benefit at any point.",
    showOnHome: true,
  },
  {
    id: "home-4",
    category: "Booking & Fees",
    question: "Are sessions available online as well as in person in Bengaluru?",
    answer:
      "Yes. Consultations are offered both online for students and families across India and abroad, and in person in Bengaluru by prior appointment.",
    showOnHome: true,
  },
  {
    id: "home-5",
    category: "Higher Education",
    question: "Do you guide students for universities in India as well as overseas?",
    answer:
      "Yes. Guidance covers both Indian higher-education pathways and international exploration (shortlisting, eligibility awareness, SOP/CV guidance and pre-departure preparation). Legal, immigration, visa-filing, financial and formal admissions representation services requiring authorised third parties are carried out by those licensed professionals.",
    showOnHome: true,
  },
  {
    id: "home-6",
    category: "Schools & Colleges",
    question: "How do schools and colleges partner with ARS Wellness Center?",
    answer:
      "Institutions engage ARS for modular workshops or annual career guidance programmes (Classes VIII–XII), cohort psychometric mapping, parent orientation sessions, life-skills workshops and student mental-wellbeing clinics—on campus, online or hybrid.",
    showOnHome: true,
  },
  {
    id: "psych-1",
    category: "Psychometric Assessments",
    question: "What four dimensions do your psychometric assessments evaluate?",
    answer:
      "Assessments are selected by age and stage and examine Aptitude (natural cognitive strengths), Interests (activities and domains that sustain curiosity), Personality (work style, collaboration and resilience patterns) and Work Values (what brings meaning and satisfaction).",
  },
  {
    id: "psych-2",
    category: "Psychometric Assessments",
    question: "Is the assessment taken online or offline, and how is the report shared?",
    answer:
      "Assessments can be completed in a guided online environment or structured session. Crucially, reports are never emailed without context—every assessment includes a one-to-one interpretation debrief with Saba Tasneem Ali.",
  },
  {
    id: "psych-3",
    category: "Psychometric Assessments",
    question: "Can a Class 8 student take the same assessment as a Class 12 student or graduate?",
    answer:
      "No. Assessment batteries are strictly age-appropriate. A Class 8–10 student's evaluation focuses on foundational aptitudes, emerging interests and stream exploration, while Class 11–12 and college students use tools tailored for degree and career-cluster alignment.",
  },
  {
    id: "psych-4",
    category: "Psychometric Assessments",
    question: "How long does the assessment and debriefing take?",
    answer:
      "The assessment itself typically takes between 60 and 90 minutes depending on the age-appropriate battery, followed by a dedicated 60-minute individual interpretation session with the student and parents.",
  },
  {
    id: "career-1",
    category: "Career Counselling",
    question: "How do you help students confused between Science, Commerce, Humanities or mixed subjects?",
    answer:
      "Under NEP-aligned flexibility and diverse boards (CBSE, ICSE, IB, IGCSE, State), stream selection is no longer rigid. We map aptitude and interest clusters against subject combinations and future degree eligibility so choices keep strong options open without overload.",
  },
  {
    id: "career-2",
    category: "Career Counselling",
    question: "Do you support young adults or graduates considering a career pivot?",
    answer:
      "Yes. Career transitions require evaluating transferable strengths, work values, skill gaps and realistic postgraduate or certification routes so the next move is deliberate rather than reactive.",
  },
  {
    id: "higher-1",
    category: "Higher Education",
    question: "What does your overseas education guidance include—and what does it exclude?",
    answer:
      "We help students explore countries, shortlist fit-first universities and courses, understand eligibility, review Statements of Purpose (SOPs) and CVs, and prepare for transition. ARS provides counselling and guidance only; formal visa filing, legal, immigration, financial documentation or licensed admissions-representation services are handled by authorised third-party specialists.",
  },
  {
    id: "parents-1",
    category: "Parents & Students",
    question: "Are parents included in the counselling process?",
    answer:
      "Yes, appropriately by age. For school students, parent participation in the initial briefing and assessment debrief is essential to align expectations and create a supportive home environment. Confidential space is also respected for adolescent wellbeing conversations.",
  },
  {
    id: "parents-2",
    category: "Parents & Students",
    question: "Is your emotional wellbeing counselling suitable for clinical or emergency psychiatric situations?",
    answer:
      "No. ARS Wellness Center provides educational, career and developmental/emotional wellbeing counselling—not emergency psychiatric care or clinical treatment. If a student or family member is in acute crisis, please contact emergency medical services or a national 24×7 helpline immediately.",
  },
  {
    id: "schools-1",
    category: "Schools & Colleges",
    question: "Can school programmes be tailored to CBSE, ICSE, IB or State Board calendars?",
    answer:
      "Yes. Every institutional engagement begins with a needs discussion with the Principal or Academic Coordinator so workshops, testing windows and parent town halls align seamlessly with term schedules and exam cycles.",
  },
  {
    id: "booking-1",
    category: "Booking & Fees",
    question: "What are the consultation and assessment fees?",
    answer:
      "Consultation and programme fees are shared transparently after the initial discovery conversation once we understand whether you need an individual session, full psychometric profiling or an institutional proposal. [Confirm fee communication wording with owner]",
  },
  {
    id: "booking-2",
    category: "Booking & Fees",
    question: "How do I book an appointment?",
    answer:
      "You can request a consultation slot through our Contact & Booking page, message us directly on WhatsApp (+91 93411 44416), or write to arswellnesscenter@gmail.com.",
  },
];
