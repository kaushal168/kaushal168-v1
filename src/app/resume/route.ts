import { NextRequest, NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";
import { resumeQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

interface ResumeAsset {
  title?: string;
  url?: string;
  originalFilename?: string;
}

export async function GET(request: NextRequest) {
  try {
    const resume = await client
      .withConfig({ useCdn: false })
      .fetch<ResumeAsset | null>(resumeQuery);

    if (resume?.url) {
      const pdfResponse = await fetch(resume.url, { cache: "no-store" });

      if (pdfResponse.ok && pdfResponse.body) {
        const rawFilename = resume.originalFilename || "Kaushal_Baid_Resume.pdf";
        const safeFilename = rawFilename.replace(/["\r\n]/g, "");

        return new NextResponse(pdfResponse.body, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `inline; filename="${safeFilename}"`,
            "Cache-Control": "public, max-age=0, must-revalidate",
          },
        });
      }
    }
  } catch (error) {
    console.error("Failed to fetch resume from Sanity:", error);
  }

  // Fallback to static public/resume.pdf if no Sanity resume is published yet
  return NextResponse.redirect(new URL("/resume.pdf", request.url), 307);
}
