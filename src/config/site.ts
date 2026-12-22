function webUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if ((url.protocol === "https:" || (process.env.NODE_ENV !== "production" && url.protocol === "http:")) && !url.username && !url.password) return url;
  } catch {
    return undefined;
  }
}

const canonical = webUrl(process.env.SITE_URL);
export const site = {
  name: process.env.BRAND_NAME || "Tudy",
  company: process.env.COMPANY_NAME || "NeonLabz",
  url: canonical?.origin || "https://tudy.example",
  indexable: canonical?.protocol === "https:" && process.env.ENABLE_INDEXING === "true",
  app: webUrl(process.env.APP_URL)?.origin,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.CONTACT_EMAIL || "support@tudy.lk") ? (process.env.CONTACT_EMAIL || "support@tudy.lk") : undefined,
  phone: /^\+?[\d ()-]{7,22}$/.test(process.env.CONTACT_PHONE || "") ? process.env.CONTACT_PHONE : undefined,
  whatsapp: /^\d{8,15}$/.test(process.env.WHATSAPP_NUMBER || "94714312538") ? "https://wa.me/" + (process.env.WHATSAPP_NUMBER || "94714312538") : undefined,
  booking: webUrl(process.env.DEMO_BOOKING_URL)?.href,
  pricingApproved: process.env.PRICING_APPROVED === "true",
  aiTraining: process.env.ALLOW_AI_TRAINING === "true",
  googleVerification: process.env.SEARCH_CONSOLE_VERIFICATION,
  bingVerification: process.env.BING_VERIFICATION,
  analytics: /^G-[A-Z0-9]+$/.test(process.env.GA_ID || "") ? process.env.GA_ID : undefined,
  socials: {
    instagram: webUrl(process.env.SOCIAL_INSTAGRAM_URL || "https://www.instagram.com/tudy.lk/")?.href,
    tiktok: webUrl(process.env.SOCIAL_TIKTOK_URL || "https://www.tiktok.com/@tudy.lk?lang=en")?.href,
    facebook: webUrl(process.env.SOCIAL_FACEBOOK_URL || "https://web.facebook.com/profile.php?id=61597575693421")?.href,
    linkedin: webUrl(process.env.SOCIAL_LINKEDIN_URL || "https://www.linkedin.com/company/tudy-lk/")?.href,
  },
};
export { webUrl };

export const portals = [
  { title: "Administrator", path: "/login", description: "Manage students, teachers, classes, attendance, fees, finance and notices.", items: ["Student and teacher records", "Attendance and tuition payments", "Finance, analytics and notices"] },
  { title: "Teacher", path: "/teacher/login", description: "Review assigned batches, student lists, class materials, notices and payment details.", items: ["Assigned batches and student lists", "Class materials and notices", "Teacher payment information"] },
  { title: "Student", path: "/student/login", description: "Find enrolled modules, learning resources, tuition payment records and profile settings.", items: ["Enrolled modules and class information", "Learning resources", "Payment history and profile"] },
] as const;
