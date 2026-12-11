import { GraduationCap, ShieldCheck, Users } from "lucide-react";
import { PageIntro } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { portals,site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Choose your " + site.name + " portal";
const description="Open the administrator, teacher or student sign-in page.";
export const metadata=pageMetadata(title,description,"/login",false);
export default function Login(){
  const icons = [ShieldCheck, Users, GraduationCap];
  return <>
    <PageIntro title={title} description={description} path="/login"/>
    <section className="shell section inner-login">
      <h2 className="sr-only">Portal access</h2>
      {!site.app && <p className="form-notice">Portal sign-in is unavailable until the application address is configured.</p>}
      <div className="portal-grid">{portals.map(({title,path,description}, index) => {
        const Icon = icons[index];
        return <Reveal key={path} delay={index * 0.06}><article className="feature-card inner-login-card">
          <div className="tile-icon"><Icon size={22} aria-hidden /></div>
          <h3>{title}</h3><p>{description}</p>
          {site.app && <a className="button primary" data-event="portal_login_click" href={site.app + path}>Open {title.toLowerCase()} login</a>}
        </article></Reveal>;
      })}</div>
    </section>
  </>;
}
