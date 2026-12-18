import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/analytics";
import { FloatingWhatsApp, Footer, Header, Schema } from "@/components/layout";
import { MotionProvider } from "@/components/motion";
import { TudyBot } from "@/components/tudy-bot";
import { site } from "@/config/site";
import { absolute, organizationId } from "@/lib/seo";
import "./globals.css";
import "./mobile.css";

const jakarta = localFont({src:"../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",weight:"200 800",display:"swap",variable:"--font-jakarta"});
const dmSans = localFont({src:"../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",weight:"100 1000",display:"swap",variable:"--font-dm"});
const oswald = localFont({src:"../../node_modules/@fontsource-variable/oswald/files/oswald-latin-wght-normal.woff2",weight:"200 700",display:"swap",variable:"--font-oswald"});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {default:site.name,template:"%s | " + site.name},
  robots: {index:site.indexable,follow:site.indexable},
  verification: {google:site.googleVerification,other:site.bingVerification ? {"msvalidate.01":site.bingVerification} : undefined},
};
export default function RootLayout({children}: {children:React.ReactNode}) {
  return <html lang="en-LK" className={jakarta.variable + " " + dmSans.variable + " " + oswald.variable}><body>
    <MotionProvider>
      <a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><FloatingWhatsApp/><TudyBot/>
    </MotionProvider>
    {site.analytics && <Analytics id={site.analytics}/>}
    <Schema data={{"@context":"https://schema.org","@graph":[
      {"@type":"Organization","@id":organizationId,name:site.company,url:site.url,...(site.email || site.phone ? {contactPoint:{"@type":"ContactPoint",contactType:"Sales",email:site.email,telephone:site.phone,areaServed:"LK",availableLanguage:"en"}} : {})},
      {"@type":"WebSite","@id":absolute("/#website"),name:site.name,url:site.url,inLanguage:"en-LK",publisher:{"@id":organizationId}},
    ]}}/>
  </body></html>;
}