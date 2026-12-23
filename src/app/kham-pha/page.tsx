import { Suspense } from "react";
import { PlaceBrowser } from "@/components/PlaceBrowser";
import { PageHeader } from "@/components/shared/PageHeader";
import { getSection } from "@/data/sections";
import { PLACES } from "@/lib/places";

const section = getSection("kham-pha");
export const metadata = { title: section.label, description: section.intro };

export default function ExplorePage() {
  return (
    <>
      <PageHeader title={section.label} intro={section.intro} section={section} />
      <div className="khung py-12 md:py-16">
        <Suspense>
          <PlaceBrowser places={PLACES} />
        </Suspense>
      </div>
    </>
  );
}
