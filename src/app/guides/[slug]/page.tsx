import { ResourcePage,resourceMetadata,resourceParams } from "@/components/resources";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return resourceParams("guides");}
export async function generateMetadata({params}:Props){return resourceMetadata("guides",(await params).slug);}
export default async function Page({params}:Props){return <ResourcePage kind="guides" slug={(await params).slug}/>;}