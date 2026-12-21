import { z } from "zod";
import { plans } from "@/config/pricing";
export const planIds=plans.map(({id})=>id);
const leadFields=z.object({
  name:z.string().trim().min(2,"Enter your full name.").max(100),
  institute:z.string().trim().min(2,"Enter the institute or class name.").max(120),
  email:z.string().trim().email("Enter a valid email address.").regex(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/,"Enter a valid email address (e.g. name@example.com).").max(254),
  phone:z.string().trim().regex(/^\+?[\d ()-]+$/,"Only digits, spaces, +, -, and () are allowed.").refine((value)=>{
    const digits=value.replace(/\D/g,"");
    if (digits.length < 9 || digits.length > 15) return false;
    if (value.startsWith("+94") || value.startsWith("94")) return digits.length === 11;
    if (value.startsWith("0")) return digits.length === 10;
    return true;
  },"Enter a valid phone or WhatsApp number (e.g. 077 123 4567 or +94 77 123 4567)."),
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
export function validateLeadField(name:string,value:string):string|undefined{
  if (!(name in leadFields.shape)) return undefined;
  const schema=leadFields.shape[name as keyof typeof leadFields.shape];
  const result=schema.safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}
export function selectedPlan(value:unknown){return typeof value === "string" && planIds.some((id)=>id === value) ? value : "";}
