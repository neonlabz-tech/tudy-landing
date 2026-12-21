"use client";
import { type FormEvent,useRef,useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock3, MessageSquare } from "lucide-react";
import { plans } from "@/config/pricing";
import { leadSchema, validateLeadField } from "@/lib/validation";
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
export function LeadForm({kind,plan,configured,web3FormsKey}: {kind:"demo"|"contact";plan:string;configured:boolean;web3FormsKey?:string}){
  const router=useRouter();
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [notice,setNotice]=useState("");
  const [pending,setPending]=useState(false);
  const [sent,setSent]=useState(false);
  const [step,setStep]=useState<1|2>(1);
  const formRef=useRef<HTMLFormElement>(null);
  const submitting=useRef(false);
  const started=useRef(false);
  const feedback=useRef<HTMLParagraphElement>(null);
  const prefix=kind + "-";
  const isContact=kind === "contact";
  const visibleFields=isContact ? fields.filter(({name})=> name === "name" || name === "email" || name === "phone") : fields;
  const described=(name:string)=>errors[name] ? prefix + name + "-error" : undefined;
  const error=(name:string)=>errors[name] && <p id={described(name)} className="form-error">{errors[name]}</p>;

  function sanitizePhone(value: string) {
    const hasPlus = value.startsWith("+");
    const cleaned = value.replace(/[^\d ()-]/g, "");
    return (hasPlus ? "+" : "") + cleaned;
  }

  function validateSingleField(name: string, value: string) {
    if (name === "message" && kind === "demo" && !value.trim()) {
      setErrors((prev) => {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      });
      return;
    }
    const msg = validateLeadField(name, value);
    setErrors((prev) => {
      if (!msg) {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      }
      if (prev[name] === msg) return prev;
      return { ...prev, [name]: msg };
    });
  }

  function goToStepTwo() {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const parsed = leadSchema.safeParse({
      ...Object.fromEntries(data),
      kind: "demo",
      location: data.get("location") || "Colombo",
      students: data.get("students") || "under-100",
      privacy: true,
    });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (stepOneNames.has(key)) nextErrors[key] ||= issue.message;
      }
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        setNotice("Check the highlighted fields before continuing.");
        requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
        return;
      }
    }
    setErrors({});
    setNotice("");
    setStep(2);
  }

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
      if (web3FormsKey) {
        const w3Res=await fetch("https://api.web3forms.com/submit",{
          method:"POST",
          headers:{"Content-Type":"application/json",Accept:"application/json"},
          body:JSON.stringify({
            access_key:web3FormsKey,
            subject:kind === "demo"
              ? `New Tudy Demo / Trial Request - ${result.data.name}`
              : `New Tudy Contact Message - ${result.data.name}`,
            from_name:"Tudy Landing",
            kind:result.data.kind,
            name:result.data.name,
            institute:result.data.institute,
            email:result.data.email.toLowerCase(),
            phone:result.data.phone,
            location:result.data.location,
            students:result.data.students,
            plan:result.data.plan,
            message:result.data.message,
          }),
        });
        const w3Body=await w3Res.json().catch(()=>null);
        if (!w3Res.ok || w3Body?.success !== true) {
          throw new Error(typeof w3Body?.message === "string" ? w3Body.message : "We could not deliver your request. Please try again shortly.");
        }
      }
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

  if (sent) return (
    <div className="contact-message-sent">
      <div className="cms-icon" aria-hidden="true">
        <CheckCircle2 size={28} />
      </div>
      <h3 role="status" tabIndex={-1} ref={feedback}>Message sent!</h3>
      <p className="cms-sub">
        Thank you for reaching out. The Tudy team will reply using the details you shared.
      </p>
      <div className="cms-meta">
        <span><Clock3 size={14} aria-hidden /> Usually replies within a few hours</span>
        <span><MessageSquare size={14} aria-hidden /> Reply via WhatsApp, phone, or email</span>
      </div>
      <div className="button-row cms-actions">
        <Link className="button primary" href="/features">
          Explore features <ArrowRight size={16} aria-hidden />
        </Link>
        <button
          type="button"
          className="button secondary"
          onClick={() => {
            submitting.current = false;
            setPending(false);
            setSent(false);
          }}
        >
          Send another message
        </button>
      </div>
    </div>
  );

  const stepOneNames = new Set(["name", "institute", "email", "phone"]);
  const stepOneFields = visibleFields.filter((f) => stepOneNames.has(f.name));
  const stepTwoFields = visibleFields.filter((f) => !stepOneNames.has(f.name));

  return <form ref={formRef} className={`lead-form${!isContact ? " is-demo-two-step" : ""}`} onSubmit={submit} noValidate aria-label={kind === "demo" ? "Demo request" : "Contact sales"} onFocusCapture={()=>{
    if (!started.current && kind === "demo") track("demo_form_start");
    started.current=true;
  }}>
    {!isContact && (
      <div className="lf-step-bar" aria-live="polite">
        <div className="lf-step-meta">
          <strong>{step === 1 ? "Step 1 of 2: Your details" : "Step 2 of 2: Your requirements"}</strong>
          <span>{step === 1 ? "50%" : "100%"}</span>
        </div>
        <div className="lf-step-track" aria-hidden="true">
          <div className="lf-step-fill" style={{ width: step === 1 ? "50%" : "100%" }} />
        </div>
      </div>
    )}
    <p ref={feedback} tabIndex={-1} role="status" className={notice ? "form-error form-notice" : "sr-only"}>{notice}</p>
    <div className="form-grid">
      <div className={`lf-step-group${!isContact && step !== 1 ? " is-hidden-mobile" : ""}`}>
        {stepOneFields.map(({name,label,autoComplete,limit,type})=><div className="field" key={name}><label htmlFor={prefix + name}>{label}</label><input id={prefix + name} name={name} type={type} inputMode={name === "phone" ? "tel" : name === "email" ? "email" : undefined} autoComplete={autoComplete} maxLength={limit} required placeholder={fieldPlaceholders[name]} aria-invalid={!!errors[name]} aria-describedby={described(name)} onInput={(e)=>{if (name === "phone") {const next=sanitizePhone(e.currentTarget.value);if (next !== e.currentTarget.value) e.currentTarget.value=next;} if (errors[name]) validateSingleField(name,e.currentTarget.value);}} onBlur={(e)=>validateSingleField(name,e.currentTarget.value)}/>{error(name)}</div>)}
      </div>

      <div className={`lf-step-group${!isContact && step !== 2 ? " is-hidden-mobile" : ""}`}>
        {stepTwoFields.map(({name,label,autoComplete,limit,type})=><div className="field" key={name}><label htmlFor={prefix + name}>{label}</label><input id={prefix + name} name={name} type={type} autoComplete={autoComplete} maxLength={limit} required placeholder={fieldPlaceholders[name]} aria-invalid={!!errors[name]} aria-describedby={described(name)} onInput={(e)=>{if (errors[name]) validateSingleField(name,e.currentTarget.value);}} onBlur={(e)=>validateSingleField(name,e.currentTarget.value)}/>{error(name)}</div>)}
        {!isContact && <div className="field"><label htmlFor={prefix + "students"}>Approximate student count</label><select name="students" id={prefix + "students"} required defaultValue="" aria-invalid={!!errors.students} aria-describedby={described("students")}><option value="" disabled>Select a range</option><option value="under-100">Under 100</option><option value="100-299">100–299</option><option value="300-999">300–999</option><option value="1000-plus">1,000 or more</option></select>{error("students")}</div>}
        <div className={isContact ? "field" : "field wide"}><label htmlFor={prefix + "plan"}>{isContact ? "Interested in" : "Interested package (optional)"}</label><select id={prefix + "plan"} name="plan" defaultValue={plan} aria-invalid={!!errors.plan} aria-describedby={described("plan")}><option value="">{isContact ? "General enquiry" : "Help me choose"}</option>{plans.map(({id,name})=><option key={id} value={id}>{name}</option>)}</select>{error("plan")}</div>
        <div className="field wide"><label htmlFor={prefix + "message"}>Message{kind === "demo" ? " (optional)" : ""}</label><textarea id={prefix + "message"} name="message" maxLength={2000} required={isContact} placeholder={isContact ? "Tell us how we can help…" : "Share your class schedule, number of teachers, or what you'd like to see…"} aria-invalid={!!errors.message} aria-describedby={described("message")}/>{error("message")}</div>
        <div className="wide"><label className="check-field"><input type="checkbox" name="privacy" required aria-invalid={!!errors.privacy} aria-describedby={described("privacy")}/> <span>I agree to be contacted about my request using the details provided.</span></label>{error("privacy")}</div>
      </div>
    </div>
    <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    {!isContact ? (
      <>
        <div className="lf-mobile-actions">
          {step === 1 ? (
            <button className="button primary" type="button" onClick={goToStepTwo}>
              Continue to requirements →
            </button>
          ) : (
            <div className="lf-step-buttons">
              <button className="button secondary" type="button" onClick={() => setStep(1)}>
                ← Back
              </button>
              <button className="button primary" type="submit" disabled={pending}>
                {pending ? "Sending…" : "Send demo request"}
              </button>
            </div>
          )}
        </div>
        <button className="button primary lf-desktop-submit" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send demo request"}
        </button>
      </>
    ) : (
      <button className="button primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
    )}
  </form>;
}
