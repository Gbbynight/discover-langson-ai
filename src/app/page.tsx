import { AssistantInvite } from "@/components/home/AssistantInvite";
import { CultureSpace } from "@/components/home/CultureSpace";
import { Destinations } from "@/components/home/Destinations";
import { Flavours } from "@/components/home/Flavours";
import { Hero } from "@/components/home/Hero";
import { LearnInvite } from "@/components/home/LearnInvite";
import { MapPreview } from "@/components/home/MapPreview";
import { Themes } from "@/components/home/Themes";

export default function Home() {
  return (
    <>
      <Hero />
      <Themes />
      <Destinations />
      <Flavours />
      <CultureSpace />
      <MapPreview />
      <AssistantInvite />
      <LearnInvite />
    </>
  );
}
