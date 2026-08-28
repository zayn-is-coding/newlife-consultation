import type { Metadata } from "next";
import HomeContent from "./_home-content";

const SITE_URL = process.env.SITE_URL || "https://www.newlifeconsulting.com";

export const metadata: Metadata = {
  title: "New Life Consulting | Rebuild Your Credit. Reclaim Your Future.",
  description:
    "Credit education and consulting for everyday people. Rebuild your credit. Reclaim your future. Structured, compliant, and results-driven credit consulting.",
  openGraph: {
    title: "New Life Consulting | Rebuild Your Credit. Reclaim Your Future.",
    description:
      "Credit education and consulting for everyday people. Structured, compliant, and results-driven.",
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/api/og?title=New%20Life%20Consulting&subtitle=Rebuild%20Your%20Credit.%20Reclaim%20Your%20Future.&image=/images/Screenshot_20260627_184529_209.jpg`, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <HomeContent />;
}
