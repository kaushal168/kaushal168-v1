import { HeroBento } from "@/components/sections/HeroBento";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Timeline } from "@/components/sections/Timeline";

export default function Home() {
  return (
    <div>
      <HeroBento />
      <FeaturedProjects />
      <Timeline />
    </div>
  );
}