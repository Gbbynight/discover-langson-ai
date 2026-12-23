import { PLACES } from "@/lib/places";
import { PlaceBrowser } from "@/components/PlaceBrowser";

export const metadata = { title: "Khám phá – Discover Lang Son AI" };

export default function ExplorePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-nui-dam">Khám phá Lạng Sơn</h1>
      <PlaceBrowser places={PLACES} />
    </div>
  );
}
