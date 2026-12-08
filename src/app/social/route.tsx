import { ImageResponse } from "next/og";
import { site } from "@/config/site";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div style={{ display:"flex",flexDirection:"column",justifyContent:"center",background:"#17143d",color:"white",width:"100%",height:"100%",padding:80,fontFamily:"sans-serif" }}>
      <span style={{color:"#b9b3ff",fontSize:46,marginBottom:32}}>{site.name}</span>
      <span style={{fontSize:74,lineHeight:1.12,maxWidth:1000}}>Tuition management software for Sri Lanka</span>
      <span style={{color:"#d9d6fb",fontSize:30,marginTop:36}}>Classes, attendance and tuition fees in one place.</span>
    </div>, { width:1200,height:630 },
  );
}