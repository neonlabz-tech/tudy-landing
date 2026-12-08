import { NextRequest,NextResponse } from "next/server";
import { site } from "@/config/site";
import { deliverLead,leadsConfigured } from "@/lib/leads";
import { leadSchema } from "@/lib/validation";
const maxBytes=8192;
const reply=(message:string,status:number)=>NextResponse.json({message},{status,headers:{"Cache-Control":"no-store"}});
export async function POST(request:NextRequest){
  const origin=request.headers.get("origin");
  const fetchSite=request.headers.get("sec-fetch-site");
  const host=request.headers.get("host");
  const browserOrigin=fetchSite === "same-origin" && host && (origin === "https://" + host || origin === "http://" + host);
  const isSameOrigin=origin && fetchSite !== "cross-site" && (browserOrigin || origin === request.nextUrl.origin || origin === site.url);
  if (!isSameOrigin || !request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return reply("This form request could not be accepted.",403);
  if (!leadsConfigured) return reply("Online requests are unavailable until the lead receiver is configured.",503);
  if (Number(request.headers.get("content-length")) > maxBytes || !request.body) return reply("This request is too large.",413);
  const reader=request.body.getReader();
  const decoder=new TextDecoder();
  let size=0;
  let text="";
  let payload:unknown;
  try {
    while (true) {
      const {done,value}=await reader.read();
      if (done) break;
      size+=value.byteLength;
      if (size > maxBytes) { await reader.cancel().catch(()=>undefined); return reply("This request is too large.",413); }
      text+=decoder.decode(value,{stream:true});
    }
    payload=JSON.parse(text+decoder.decode());
  } catch { return reply("The form request is invalid.",400); }
  const parsed=leadSchema.safeParse(payload);
  if (!parsed.success) return reply("Check the form fields and try again.",422);
  if (parsed.data.website) return reply("This form request could not be accepted.",400);
  const network=(request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim().slice(0,120);
  const result=await deliverLead(parsed.data,network);
  if (result === "limited") return reply("Too many attempts. Please try again later.",429);
  if (result === "processing") return reply("Your previous request is processing. Wait a moment and try again.",409);
  if (result === "unavailable") return reply("We could not deliver your request. Please try again shortly.",503);
  const response=NextResponse.json({accepted:true},{headers:{"Cache-Control":"no-store"}});
  response.cookies.set("tudy-lead-accepted","1",{httpOnly:true,sameSite:"lax",secure:request.nextUrl.protocol === "https:",path:"/book-demo/thanks",maxAge:300});
  return response;
}

