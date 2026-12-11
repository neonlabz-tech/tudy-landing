import { z } from "zod";
import { plans } from "@/config/pricing";
export const planIds=plans.map(({id})=>id);
const leadFields=z.object({
  name:z.string().trim().min(2,"Enter your full name.").max(100),
  institute:z.string().trim().min(2,"Enter the institute or class name.").max(120),
  email:z.email("Enter a valid email address.").max(254),
  phone:z.string().trim().regex(/^\+?[\d ()-]+$/,"Enter a valid phone or WhatsApp number.").refine((value)=>{const length=value.replace(/\D/g,"").length;return length>=8 && length<=15;},"Enter 8 to 15 digits."),
  location:z.string().trim().min(2,"Enter your district or city.").max(100),
  students:z.enum(["under-100","100-299","300-999","1000-plus"],"Choose an approximate student count."),
  plan:z.union([z.enum(planIds),z.literal("")]),
  message:z.string().trim().max(2000,"Use 2,000 characters or fewer."),
  privacy:z.literal(true,"Acknowledge how your information will be used."),
  website:z.string().max(250),
});
export const leadSchema=z.discriminatedUnion("kind",[
  leadFields.extend({kind:z.literal("demo")}),
  leadFields.extend({
    kind:z.literal("contact"),
    institute:leadFields.shape.institute.optional(),
    location:leadFields.shape.location.optional(),
    students:leadFields.shape.students.optional(),
    message:leadFields.shape.message.min(5,"Enter a short message so the team can respond."),
  }),
]);
export type Lead=z.infer<typeof leadSchema>;
export function selectedPlan(value:unknown){return typeof value === "string" && planIds.some((id)=>id === value) ? value : "";}
