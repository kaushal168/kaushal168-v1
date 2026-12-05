import { createOgImage } from "@/lib/og";

export const alt = "Kaushal Baid — Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    title: "Software Engineer building scalable systems & Agentic AI.",
    subtitle:
      "Designing high-throughput backend microservices and autonomous AI workflows.",
  });
}
