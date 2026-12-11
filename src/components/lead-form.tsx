"use client";
import { type FormEvent,useRef,useState } from "react";
import { useRouter } from "next/navigation";
import { plans } from "@/config/pricing";
import { leadSchema } from "@/lib/validation";
import { track } from "@/lib/analytics";

const fields=[
  {name:"name",label:"Full name",autoComplete:"name",limit:100,type:"text"},
  {name:"institute",label:"Institute or class name",autoComplete:"organization",limit:120,type:"text"},
  {name:"email",label:"Email address",autoComplete:"email",limit:254,type:"email"},
  {name:"phone",label:"Phone or WhatsApp number",autoComplete:"tel",limit:22,type:"tel"},
  {name:"location",label:"District or city",autoComplete:"address-level2",limit:100,type:"text"},
] as const;
const fieldPlaceholders: Record<string,string> = {
  name:"e.g. Nimal Perera",
  institute:"e.g. Apex Tuition Academy",
  email:"you@example.com",
  phone:"+94 77 123 4567",
  location:"e.g. Colombo, Kandy, Galle",
};
export function LeadForm({kind,plan,configured}: {kind:"demo"|"contact";plan:string;configured:boolean}){
  const router=useRouter();
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [notice,setNotice]=useState("");
  const [pending,setPending]=useState(false);
  const [sent,setSent]=useState(false);
  const submitting=useRef(false);
  const started=useRef(false);
  const feedback=useRef<HTMLParagraphElement>(null);
  const prefix=kind + "-";
  const isContact=kind === "contact";
  const visibleFields=isContact ? fields.filter(({name})=> name === "name" || name === "email" || name === "phone") : fields;
  const described=(name:string)=>errors[name] ? prefix + name + "-error" : undefined;
  const error=(name:string)=>errors[name] && <p id={described(name)} className="form-error">{errors[name]}</p>;

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if (submitting.current) return;
    const form=event.currentTarget;
    const data=new FormData(form);
    const result=leadSchema.safeParse({...Object.fromEntries(data),kind,privacy:data.get("privacy") === "on"});
    setNotice("");
    if (!result.success) {
      const errors:Record<string,string>={};
      for (const issue of result.error.issues) errors[String(issue.path[0])] ||= issue.message;
      setErrors(errors);
      setNotice("Check the highlighted fields.");
      requestAnimationFrame(()=>form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      if (kind === "demo") track("demo_form_submit_error");
      return;
    }
    setErrors({});
    if (!configured) {
      setNotice("We can’t receive requests right now. Please try again later.");
      requestAnimationFrame(()=>feedback.current?.focus());
      return;
    }
    submitting.current=true;
    setPending(true);
    try {
      const response=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(result.data)});
      const body=await response.json();
      if (!response.ok || body.accepted !== true) throw new Error(typeof body.message === "string" ? body.message : "We could not send your request. Try again shortly.");
      if (isContact) {
        setSent(true);
        requestAnimationFrame(()=>feedback.current?.focus());
        return;
      }
      if (kind === "demo") track("demo_form_submit_success");
      router.push("/book-demo/thanks");
    } catch(error) {
      setNotice(error instanceof Error && error.message && error.name === "Error" ? error.message : "We could not send your request. Try again shortly.");
      requestAnimationFrame(()=>feedback.current?.focus());
      submitting.current=false;
      setPending(false);
      if (kind === "demo") track("demo_form_submit_error");
    }
  }

  if (sent) return <div className="contact-message-sent">
    <p role="status" tabIndex={-1} ref={feedback}><strong>Message sent.</strong> The Tudy team can reply using the details you shared.</p>
  </div>;

  return <form className="lead-form" onSubmit={submit} noValidate aria-label={kind === "demo" ? "Demo request" : "Contact sales"} onFocusCapture={()=>{
    if (!started.current && kind === "demo") track("demo_form_start");
    started.current=true;
  }}>
    <p ref={feedback} tabIndex={-1} role="status" className={notice ? "form-error form-notice" : "sr-only"}>{notice}</p>
    <div className="form-grid">
      {visibleFields.map(({name,label,autoComplete,limit,type})=><div className="field" key={name}><label htmlFor={prefix + name}>{label}</label><input id={prefix + name} name={name} type={type} autoComplete={autoComplete} maxLength={limit} required placeholder={fieldPlaceholders[name]} aria-invalid={!!errors[name]} aria-describedby={described(name)}/>{error(name)}</div>)}
      {!isContact && <div className="field"><label htmlFor={prefix + "students"}>Approximate student count</label><select name="students" id={prefix + "students"} required defaultValue="" aria-invalid={!!errors.students} aria-describedby={described("students")}><option value="" disabled>Select a range</option><option value="under-100">Under 100</option><option value="100-299">100–299</option><option value="300-999">300–999</option><option value="1000-plus">1,000 or more</option></select>{error("students")}</div>}
      <div className={isContact ? "field" : "field wide"}><label htmlFor={prefix + "plan"}>{isContact ? "Interested in" : "Interested package (optional)"}</label><select id={prefix + "plan"} name="plan" defaultValue={plan} aria-invalid={!!errors.plan} aria-describedby={described("plan")}><option value="">{isContact ? "General enquiry" : "Help me choose"}</option>{plans.map(({id,name})=><option key={id} value={id}>{name}</option>)}</select>{error("plan")}</div>
      <div className="field wide"><label htmlFor={prefix + "message"}>Message{kind === "demo" ? " (optional)" : ""}</label><textarea id={prefix + "message"} name="message" maxLength={2000} required={isContact} placeholder={isContact ? "Tell us how we can help…" : "Share your class schedule, number of teachers, or what you'd like to see…"} aria-invalid={!!errors.message} aria-describedby={described("message")}/>{error("message")}</div>
      <div className="wide"><label className="check-field"><input type="checkbox" name="privacy" required aria-invalid={!!errors.privacy} aria-describedby={described("privacy")}/> <span>I agree to be contacted about my request using the details provided.</span></label>{error("privacy")}</div>
    </div>
    <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <button className="button primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Send " + (kind === "demo" ? "demo request" : "message")}</button>
  </form>;
}
