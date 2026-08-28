import type { Metadata } from "next";
import ServicesContent from "./_services-content";
import { buildBreadcrumbs } from "@/lib/metadata";

const SITE_URL = process.env.SITE_URL || "https://www.newlifeconsulting.com";

export const metadata: Metadata = {
  title: "Our Services | Credit Consulting & Dispute Guidance",
  description:
    "Credit file analysis, dispute guidance, credit profile optimization, and credit mentoring. Every service built around your situation.",
  openGraph: {
    title: "Our Services | Credit Consulting & Dispute Guidance",
    description:
      "Credit file analysis, dispute guidance, credit profile optimization, and credit mentoring.",
    url: `${SITE_URL}/services`,
    images: [{ url: `${SITE_URL}/api/og?title=Our%20Services&subtitle=Credit%20Consulting%20%26%20Dispute%20Guidance&image=/images/Screenshot_20260501_164240_Drive.jpg`, width: 1200, height: 630 }],
  },
};

const breadcrumbs = buildBreadcrumbs([
  { name: "Home", path: "/" },
  { name: "Services" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <ServicesContent />
    </>
  );
}
