import { ResourceIndex,resourceIndexMetadata } from "@/components/resources";
export const metadata=resourceIndexMetadata("blog");
export default function Page(){return <ResourceIndex kind="blog"/>;}