export type Resource = {
  kind: "blog" | "guides";
  slug: string;
  title: string;
  summary: string;
  author?: string;
  published?: string;
  updated?: string;
  image?: { src: string; alt: string; width: number; height: number };
  categories: string[];
  related?: string[];
  draft: boolean;
  sections: { heading: string; paragraphs: string[] }[];
};
export const resources: Resource[] = [{
  kind:"guides",slug:"prepare-for-a-tuition-software-demo",title:"How to prepare for a tuition software demo",summary:"Bring an example class and a short list of tasks to test.",categories:["Getting started"],draft:true,
  sections:[
    {heading:"Write down one busy class day",paragraphs:["Pick a regular class day. Note who checks in students, who records payments and who handles timetable changes. Use the example to agree on what the demo should cover."]},
    {heading:"Bring anonymous sample records",paragraphs:["Prepare a sample batch, imaginary student records and an example partial payment. A shared scenario lets the office and teachers compare how they would complete the same task."]},
    {heading:"Agree what success looks like",paragraphs:["Ask each role to identify one task it should be able to finish independently. Record questions about migration, support and rollout as implementation decisions."]},
  ],
}];
export function publishedResources(kind: Resource["kind"]) {
  return resources.filter((item) => item.kind === kind && !item.draft && item.sections.length && item.published && item.author);
}
export function readingMinutes(resource: Resource) {
  return Math.max(1, Math.ceil(resource.sections.flatMap(({paragraphs}) => paragraphs).join(" ").trim().split(/\s+/).length / 220));
}