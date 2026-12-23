import { PageHeader } from "@/components/shared/PageHeader";
import { TopicSections } from "@/components/shared/TopicSections";
import { getSection } from "@/data/sections";

const section = getSection("van-hoa");
export const metadata = { title: section.label, description: section.intro };

export default function CulturePage() {
  return (
    <>
      <PageHeader title={section.label} intro={section.intro} section={section} />
      <TopicSections section={section} />
    </>
  );
}
