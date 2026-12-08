export type RoleKey = "admin" | "teacher" | "student";
export type TabKey = "all" | RoleKey;

export type WorkflowCardId =
  | "admin-mgmt"
  | "admin-classes"
  | "admin-fees"
  | "teacher-batches"
  | "teacher-payments"
  | "student-learning";

export interface WorkflowCardData {
  id: WorkflowCardId;
  role: RoleKey;
  column: "left" | "right";
  title: string;
  bullets: readonly string[];
  exampleBadge?: string;
  icon: "users" | "calendar" | "wallet" | "book" | "layers" | "graduation";
}

export interface WorkflowScenario {
  id: string;
  hubStatus: string;
  sourceId: WorkflowCardId;
  destinationIds: readonly WorkflowCardId[];
  resultBadge: string;
  resultCardId: WorkflowCardId;
}

export const workflowCards: readonly WorkflowCardData[] = [
  {
    id: "admin-mgmt",
    role: "admin",
    column: "left",
    title: "Students & Batches",
    bullets: ["Register students and teachers", "Assign modules and batches"],
    exampleBadge: "STU-2026-004",
    icon: "users",
  },
  {
    id: "admin-classes",
    role: "admin",
    column: "left",
    title: "Classes & Attendance",
    bullets: ["Schedule classes", "Scan QR cards & mark attendance"],
    exampleBadge: "Present",
    icon: "calendar",
  },
  {
    id: "admin-fees",
    role: "admin",
    column: "left",
    title: "Fees & Finance",
    bullets: ["Record tuition fees & expenses", "Record teacher salaries"],
    exampleBadge: "LKR 5,000 paid",
    icon: "wallet",
  },
  {
    id: "teacher-batches",
    role: "teacher",
    column: "right",
    title: "Teacher · Batches & Notes",
    bullets: ["View assigned classes & rosters", "Share study materials & notices"],
    icon: "book",
  },
  {
    id: "teacher-payments",
    role: "teacher",
    column: "right",
    title: "Teacher · Payments",
    bullets: ["View teacher payment records"],
    icon: "layers",
  },
  {
    id: "student-learning",
    role: "student",
    column: "right",
    title: "Student · Learning & Fees",
    bullets: ["View modules, schedules & notes", "Review LKR fee payment history"],
    icon: "graduation",
  },
];

export const workflowScenarios: readonly WorkflowScenario[] = [
  {
    id: "registration",
    hubStatus: "Registering student",
    sourceId: "admin-mgmt",
    destinationIds: ["student-learning"],
    resultCardId: "student-learning",
    resultBadge: "Enrolled in Grade 10 Maths",
  },
  {
    id: "class-scheduling",
    hubStatus: "Scheduling class",
    sourceId: "admin-classes",
    destinationIds: ["teacher-batches", "student-learning"],
    resultCardId: "teacher-batches",
    resultBadge: "Grade 10 Maths · Tue 4:00 PM",
  },
  {
    id: "tuition-payment",
    hubStatus: "Recording tuition payment",
    sourceId: "admin-fees",
    destinationIds: ["student-learning"],
    resultCardId: "student-learning",
    resultBadge: "LKR 5,000 payment recorded",
  },
  {
    id: "teacher-payment",
    hubStatus: "Recording teacher salary",
    sourceId: "admin-fees",
    destinationIds: ["teacher-payments"],
    resultCardId: "teacher-payments",
    resultBadge: "Salary payment recorded",
  },
];

export const portalLinks = [
  { label: "Explore Admin Portal", href: "/features/student-management", role: "admin" as const },
  { label: "Explore Teacher Portal", href: "/features/teacher-portal", role: "teacher" as const },
  { label: "Explore Student Portal", href: "/features/student-portal", role: "student" as const },
] as const;
