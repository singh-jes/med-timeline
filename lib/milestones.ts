import { Milestone, TimelineConfig } from "./types";

export const DEFAULT_MILESTONES: Milestone[] = [
  {
    id: "1",
    date: "May (Year 1)",
    title: "Begin Pre-Med Post-Bacc Program",
    category: "education",
    description: "Start your formal academic preparation for medical school.",
    details: [
      "Enroll in required pre-med coursework: Biology, General Chemistry, Organic Chemistry, Physics, and Math",
      "Target a 3.7+ science GPA to remain competitive for MD programs",
      "Connect with your institution's pre-health advisor and form study groups",
      "Begin identifying faculty for future recommendation letters",
    ],
  },
  {
    id: "2",
    date: "Ongoing",
    title: "Clinical Volunteering",
    category: "clinical",
    description:
      "Build meaningful, sustained patient-facing experience throughout your journey.",
    isOngoing: true,
    details: [
      "Volunteer with programs like the Hospital Elder Life Program (HELP) or similar patient-facing roles",
      "Aim for 200+ hours of direct patient contact before you apply",
      "Keep a reflection journal of patient interactions — it fuels your personal statement",
      "Seek roles that involve direct patient care, not just administrative tasks",
    ],
  },
  {
    id: "3",
    date: "Summer/Fall (Year 1)",
    title: "Physician Shadowing Rotations",
    category: "shadowing",
    description:
      "Observe physicians across specialties to confirm and deepen your career commitment.",
    details: [
      "Focus shadowing on Cardiology and Ophthalmology as primary areas",
      "Target 40–100 hours across 2–3 specialties to show breadth of interest",
      "Ask each physician about their path — especially valuable if they are also career changers",
      "Document your reflections; these become rich material for your personal statement",
    ],
  },
  {
    id: "4",
    date: "January – April (Year 2)",
    title: "Dedicated MCAT Study Block",
    category: "exam",
    description:
      "A focused, structured preparation period to maximize your MCAT score.",
    details: [
      "Build a structured schedule using AAMC official materials, Anki, and a prep course if needed",
      "Target a score of 510+ to stay competitive for MD programs",
      "Take at least 5 full-length practice exams under timed, exam-day conditions",
      "Register for a May or June test date to receive scores before primary applications open",
    ],
  },
  {
    id: "5",
    date: "Late May (Year 2)",
    title: "Submit AMCAS Primary Application",
    category: "application",
    description:
      "Submit on opening day to gain a competitive advantage in the rolling admissions cycle.",
    details: [
      "AMCAS opens in late May; submit on day one — early applicants statistically receive more interview invitations",
      "Your personal statement must answer 'why medicine, why now?' — this narrative is especially powerful for career changers",
      "Curate 3–5 most meaningful experiences; quality and reflection outweigh quantity",
      "Finalize a balanced school list of 15–20 programs including reach, target, and safety schools",
    ],
  },
  {
    id: "6",
    date: "July – August (Year 2)",
    title: "Secondary Applications & Interview Prep",
    category: "application",
    description:
      "Complete secondaries promptly and prepare a polished, authentic interview persona.",
    details: [
      "Complete each secondary application within 2 weeks of receipt to maintain your early-applicant advantage",
      "Prepare for both MMI (Multiple Mini Interview) and traditional panel interview formats",
      "Refine your 'career-change' narrative: your non-traditional background is a differentiator, not a liability",
      "Conduct mock interviews with a pre-health advisor, mentor, or trusted colleague",
    ],
  },
];

export function generateMilestones(config: TimelineConfig): Milestone[] {
  const year1 = parseInt(config.postBaccYear);
  const year2 = year1 + 1;
  const month = config.postBaccMonth;

  return [
    {
      id: "1",
      date: `${month} ${year1}`,
      title: "Begin Pre-Med Post-Bacc Program",
      category: "education",
      description: "Start your formal academic preparation for medical school.",
      details: [
        "Enroll in required pre-med coursework: Biology, General Chemistry, Organic Chemistry, Physics, and Math",
        "Target a 3.7+ science GPA to remain competitive for MD programs",
        "Connect with your institution's pre-health advisor and form study groups",
        "Begin identifying faculty for future recommendation letters",
      ],
    },
    {
      id: "2",
      date: "Ongoing",
      title: "Clinical Volunteering",
      category: "clinical",
      description:
        "Build meaningful, sustained patient-facing experience throughout your journey.",
      isOngoing: true,
      details: [
        "Volunteer with programs like the Hospital Elder Life Program (HELP) or similar patient-facing roles",
        "Aim for 200+ hours of direct patient contact before you apply",
        "Keep a reflection journal of patient interactions — it fuels your personal statement",
        "Seek roles that involve direct patient care, not just administrative tasks",
      ],
    },
    {
      id: "3",
      date: `Summer/Fall ${year1}`,
      title: "Physician Shadowing Rotations",
      category: "shadowing",
      description:
        "Observe physicians across specialties to confirm and deepen your career commitment.",
      details: [
        "Focus shadowing on Cardiology and Ophthalmology as primary areas",
        "Target 40–100 hours across 2–3 specialties to show breadth of interest",
        "Ask each physician about their path — especially valuable if they are also career changers",
        "Document your reflections; these become rich material for your personal statement",
      ],
    },
    {
      id: "4",
      date: `January – April ${year2}`,
      title: "Dedicated MCAT Study Block",
      category: "exam",
      description:
        "A focused, structured preparation period to maximize your MCAT score.",
      details: [
        "Build a structured schedule using AAMC official materials, Anki, and a prep course if needed",
        "Target a score of 510+ to stay competitive for MD programs",
        "Take at least 5 full-length practice exams under timed, exam-day conditions",
        `Register for a May or June ${year2} test date to receive scores before primary applications open`,
      ],
    },
    {
      id: "5",
      date: `Late May ${year2}`,
      title: "Submit AMCAS Primary Application",
      category: "application",
      description:
        "Submit on opening day to gain a competitive advantage in the rolling admissions cycle.",
      details: [
        "AMCAS opens in late May; submit on day one — early applicants statistically receive more interview invitations",
        "Your personal statement must answer 'why medicine, why now?' — this narrative is especially powerful for career changers",
        "Curate 3–5 most meaningful experiences; quality and reflection outweigh quantity",
        `Finalize a balanced school list of 15–20 programs targeting ${config.targetYear} matriculation`,
      ],
    },
    {
      id: "6",
      date: `July – August ${year2}`,
      title: "Secondary Applications & Interview Prep",
      category: "application",
      description:
        "Complete secondaries promptly and prepare a polished, authentic interview persona.",
      details: [
        "Complete each secondary application within 2 weeks of receipt to maintain your early-applicant advantage",
        "Prepare for both MMI (Multiple Mini Interview) and traditional panel interview formats",
        "Refine your 'career-change' narrative: your non-traditional background is a differentiator, not a liability",
        "Conduct mock interviews with a pre-health advisor, mentor, or trusted colleague",
      ],
    },
  ];
}
