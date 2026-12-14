import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro, Schema } from "@/components/layout";
import { ReadingProgress, Reveal } from "@/components/motion";
import { type Resource,publishedResources,readingMinutes } from "@/content/resources";
import { absolute,metadata,organizationId } from "@/lib/seo";

type Kind=Resource["kind"];
const names={blog:"Blog",guides:"Guides"};
const summaries={blog:"Articles about running tuition classes in Sri Lanka.",guides:"Practical checklists for attendance, tuition payments and class administration."};
export function resourceIndexMetadata(kind:Kind){
  return metadata(names[kind],summaries[kind],"/" + kind,publishedResources(kind).length > 0);
}
export function ResourceIndex({kind}: {kind:Kind}){
  const entries=publishedResources(kind);
  return <><PageIntro title={names[kind]} description={summaries[kind]} path={"/" + kind}/><section className="shell section content">
    {entries.length ? <><h2>Latest {kind === "guides" ? "guides" : "articles"}</h2><div className="resource-list">{entries.map(({slug,title,summary,image})=><article key={slug} className="resource-item">{image && <Link href={"/" + kind + "/" + slug} className="resource-thumb"><Image src={image.src} alt={image.alt} width={160} height={110} /></Link>}<div className="resource-item-body"><h3><Link className="text-link" href={"/" + kind + "/" + slug}>{title}</Link></h3><p>{summary}</p></div></article>)}</div></> : <>
      <h2>Start with a task</h2><p>These walkthroughs explain the steps your staff can take in Tudy.</p>
      <ul className="inner-resource-list">
        <li><Link className="text-link" href="/how-it-works#workspace-flow">Set up the workspace</Link><p>See how institute records, teacher accounts and student enrolments connect.</p></li>
        <li><Link className="text-link" href="/features/qr-attendance">Record attendance</Link><p>Follow a QR card from student registration through class check-in.</p></li>
        <li><Link className="text-link" href="/features/fee-management">Review tuition fees</Link><p>Find the applicable fee period, record payment and check the balance.</p></li>
      </ul>
    </>}
  </section></>;
}
export function resourceParams(kind:Kind){return publishedResources(kind).map(({slug})=>({slug}));}
function getResource(kind:Kind,slug:string){
  const resource=publishedResources(kind).find((entry)=>entry.slug === slug);
  if (!resource) notFound();
  return resource;
}
export function resourceMetadata(kind:Kind,slug:string){
  const resource=getResource(kind,slug);
  const result=metadata(resource.title,resource.summary,"/" + kind + "/" + slug);
  return {...result,openGraph:{...result.openGraph,type:"article" as const,publishedTime:resource.published,modifiedTime:resource.updated,...(resource.image ? {images:[absolute(resource.image.src)]} : {})}};
}
export function ResourcePage({kind,slug}: {kind:Kind;slug:string}){
  const resource=getResource(kind,slug);
  const path="/" + kind + "/" + slug;
  const related=publishedResources(kind).filter((entry)=>resource.related?.includes(entry.slug) && entry.slug !== slug);
  return <><ReadingProgress /><PageIntro title={resource.title} description={resource.summary} path={path} parent={{href:"/" + kind,label:names[kind]}}/>
    <Reveal><article className="shell section content"><p>{resource.author} · <time dateTime={resource.published}>{resource.published}</time> · {readingMinutes(resource)} min read</p>
      {resource.updated && <p>Updated <time dateTime={resource.updated}>{resource.updated}</time></p>}<p>{resource.categories.join(" · ")}</p>
      <nav aria-label="Contents"><h2>Contents</h2><ol>{resource.sections.map(({heading},index)=><li key={heading}><a className="text-link" href={"#section-" + (index + 1)}>{heading}</a></li>)}</ol></nav>
      {resource.sections.map(({heading,paragraphs},index)=><section key={heading}><h2 id={"section-" + (index + 1)}>{heading}</h2>{paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</section>)}
      {related.length > 0 && <section><h2>Related reading</h2><ul>{related.map(({slug,title})=><li key={slug}><Link className="text-link" href={"/" + kind + "/" + slug}>{title}</Link></li>)}</ul></section>}
    </article></Reveal>
    <Schema data={{"@context":"https://schema.org","@type":kind === "blog" ? "BlogPosting" : "Article",headline:resource.title,description:resource.summary,author:{"@type":"Person",name:resource.author},datePublished:resource.published,dateModified:resource.updated,mainEntityOfPage:absolute(path),publisher:{"@id":organizationId},image:resource.image ? absolute(resource.image.src) : undefined}}/>
  </>;
}
