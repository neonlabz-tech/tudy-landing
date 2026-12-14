import "../mobile.css";
import { notFound } from "next/navigation";
import { FeatureWorkflowShowcase } from "@/components/feature-workflow-showcase";
import { DemoBand, PageIntro } from "@/components/layout";
import { features } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return features.map(({ slug }) => ({ slug }));
}

async function getFeature(params: Props["params"]) {
  const { slug } = await params;
  const feature = features.find((item) => item.slug === slug);
  if (!feature) notFound();
  return feature;
}

export async function generateMetadata({ params }: Props) {
  const { slug, name, description } = await getFeature(params);
  return pageMetadata(name, description, "/features/" + slug);
}

export default async function FeaturePage({ params }: Props) {
  const { slug, name, description, steps, question, answer } = await getFeature(params);
  return (
    <>
      <PageIntro
        title={name}
        description={description}
        path={"/features/" + slug}
        parent={{ href: "/features", label: "Features" }}
      />
      <section className="shell section inner-feature-detail">
        <FeatureWorkflowShowcase
          slug={slug}
          name={name}
          description={description}
          steps={steps}
          question={question}
          answer={answer}
        />
      </section>
      <DemoBand />
    </>
  );
}
