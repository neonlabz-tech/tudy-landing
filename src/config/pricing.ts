export const annualDiscount = 20;
export const plans = [
  { id: "starter", name: "Starter", audience: "Individual tutors and small classes", monthly: 2990, students: 100, teachers: 2, features: ["Student and teacher management", "Modules and batches", "Manual attendance", "Tuition fee tracking and payment history", "PDF receipts", "Class scheduling", "Standard support"] },
  { id: "growth", name: "Growth", audience: "Growing tuition institutes", monthly: 5990, students: 300, teachers: 5, features: ["QR attendance and student QR cards", "Student portal", "Learning materials", "Notices and notifications", "Income and expense management", "Additional reporting"] },
  { id: "professional", name: "Professional", audience: "Established tuition institutes", monthly: 9990, students: 1000, teachers: 15, features: ["Teacher portal", "Teacher payment management", "Advanced analytics", "Detailed financial reporting", "Priority support"] },
  { id: "enterprise", name: "Enterprise", audience: "Large education organisations", monthly: null, students: null, teachers: null, features: [] },
] as const;
export const recommendedPlan = "growth";
export function annualPrice(monthly: number) {
  return Math.round(monthly * 12 * (100 - annualDiscount) / 100);
}
export function lkr(amount: number) {
  return "LKR " + new Intl.NumberFormat("en-LK", { maximumFractionDigits: 2 }).format(amount);
}
