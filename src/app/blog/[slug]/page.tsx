import { ResourcePage,resourceMetadata,resourceParams } from "@/components/resources";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return resourceParams("blog");}
export async function generateMetadata({params}:Props){return resourceMetadata("blog",(await params).slug);}
export default async function Page({params}:Props){return <ResourcePage kind="blog" slug={(await params).slug}/>;}