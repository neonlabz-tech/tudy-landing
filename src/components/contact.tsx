import { site } from "@/config/site";
export function ContactOptions(){
  const options=[
    {href:site.email ? "mailto:" + site.email : undefined,label:site.email,event:"contact_click"},
    {href:site.phone ? "tel:" + site.phone.replace(/[^\d+]/g,"") : undefined,label:site.phone,event:"contact_click"},
    {href:site.whatsapp,label:"Message on WhatsApp",event:"whatsapp_click"},
    {href:site.booking,label:"Open demo calendar",event:"book_demo_click"},
  ].filter(({href})=>href);
  return <aside className="contact-box"><h2>{options.length ? "Other ways to reach us" : "What to include"}</h2>
    {options.length > 0 && <ul>{options.map(({href,label,event})=><li key={href}><a className="text-link" href={href} data-event={event}>{label}</a></li>)}</ul>}
    <p>Share the workflows you want to discuss. Leave student names, payments and other private records out of the message.</p>
  </aside>;
}