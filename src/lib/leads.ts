import "server-only";
import { createHmac,randomUUID } from "node:crypto";
import { webUrl } from "@/config/site";
import type { Lead } from "@/lib/validation";

const endpoint=webUrl(process.env.LEAD_WEBHOOK_URL);
const store=webUrl(process.env.RATE_LIMIT_STORE_URL);
const receiverToken=process.env.LEAD_WEBHOOK_TOKEN;
const redisToken=process.env.RATE_LIMIT_STORE_TOKEN;
const web3FormsKey=process.env.WEB3FORMS_ACCESS_KEY?.trim();
const webhookConfigured=Boolean(endpoint && store && receiverToken && redisToken);
export const leadsConfigured=Boolean(web3FormsKey || webhookConfigured);
const rateScript="local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]); end; return n";
const finishScript="if redis.call('GET', KEYS[1]) ~= ARGV[1] then return 0 end; if ARGV[2] == 'accepted' then return redis.call('SET', KEYS[1], 'accepted', 'EX', 86400) end; return redis.call('DEL', KEYS[1])";

async function redis(command:(string|number)[]){
  if (!store || !redisToken) throw new Error("Rate limit store unavailable");
  const response=await fetch(store,{method:"POST",headers:{Authorization:"Bearer " + redisToken,"Content-Type":"application/json"},body:JSON.stringify(command),cache:"no-store",signal:AbortSignal.timeout(5000),redirect:"error"});
  if (!response.ok) throw new Error("Rate limit store failed");
  const {result,error}=await response.json();
  if (error) throw new Error("Rate limit command failed");
  return result;
}
function hash(value:string){
  if (!receiverToken) throw new Error("Lead receiver unavailable");
  return createHmac("sha256",receiverToken).update(value).digest("hex");
}
async function deliverViaWeb3Forms(lead:Lead,accessKey:string):Promise<boolean>{
  try {
    const response=await fetch("https://api.web3forms.com/submit",{
      method:"POST",
      headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({
        access_key:accessKey,
        subject:lead.kind === "demo"
          ? `New Tudy Demo / Trial Request - ${lead.name}`
          : `New Tudy Contact Message - ${lead.name}`,
        from_name:"Tudy Landing",
        kind:lead.kind,
        name:lead.name,
        institute:lead.institute,
        email:lead.email.toLowerCase(),
        phone:lead.phone,
        location:lead.location,
        students:lead.students,
        plan:lead.plan,
        message:lead.message,
      }),
      cache:"no-store",
      signal:AbortSignal.timeout(8000),
      redirect:"error",
    });
    if (!response.ok) return false;
    const data=await response.json().catch(()=>null);
    return Boolean(data && data.success === true);
  } catch {
    return false;
  }
}
export async function deliverLead(lead:Lead,network:string):Promise<"accepted"|"limited"|"processing"|"unavailable">{
  if (!leadsConfigured) return "unavailable";
  if (web3FormsKey && !webhookConfigured) {
    return (await deliverViaWeb3Forms(lead,web3FormsKey)) ? "accepted" : "unavailable";
    return "accepted";
  }
  if (!endpoint || !receiverToken) return "unavailable";
  const leadDetails={
    kind:lead.kind,name:lead.name,institute:lead.institute,email:lead.email.toLowerCase(),phone:lead.phone,
    location:lead.location,students:lead.students,plan:lead.plan,message:lead.message,privacyAcknowledged:lead.privacy,
  };
  const fingerprint=hash(JSON.stringify(leadDetails));
  const key="tudy:lead:" + fingerprint;
  const lock=randomUUID();
  try {
    const previous=await redis(["GET",key]);
    if (previous === "accepted") return "accepted";
    if (previous) return "processing";
    const limits=await Promise.all([
      redis(["EVAL",rateScript,1,"tudy:ip:" + hash(network),600]),
      redis(["EVAL",rateScript,1,"tudy:email:" + hash(leadDetails.email),3600]),
    ]);
    if (Number(limits[0]) > 15 || Number(limits[1]) > 6) return "limited";
    if (await redis(["SET",key,lock,"NX","EX",45]) !== "OK") return "processing";
    let accepted=false;
    try {
      const response=await fetch(endpoint,{method:"POST",headers:{Authorization:"Bearer " + receiverToken,"Content-Type":"application/json","Idempotency-Key":fingerprint},body:JSON.stringify(leadDetails),cache:"no-store",signal:AbortSignal.timeout(8000),redirect:"error"});
      accepted=response.ok;
    } finally {
      await redis(["EVAL",finishScript,1,key,lock,accepted ? "accepted" : "retry"]).catch(()=>undefined);
    }
    return accepted ? "accepted" : "unavailable";
  } catch {
    return "unavailable";
  }
}
