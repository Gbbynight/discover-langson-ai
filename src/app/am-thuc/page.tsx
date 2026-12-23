import { PageHeader } from "@/components/shared/PageHeader";
import { TopicSections } from "@/components/shared/TopicSections";
import { getSection } from "@/data/sections";

const section = getSection("am-thuc");
export const metadata = { title: section.label, description: section.intro };

export default function FoodPage() {
  return (
    <>
      <PageHeader title={section.label} intro={section.intro} section={section} />
      <TopicSections section={section} />
    </>
  );
}
