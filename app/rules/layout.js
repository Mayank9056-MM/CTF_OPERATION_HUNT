import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata = {
  title: "Rules & Code of Conduct",
  description: `Official rules, flag format, hint penalties, scoring, schedule, and code of conduct for ${SITE_CONFIG.fullTitle}.`,
  alternates: { canonical: "/rules" },
  openGraph: {
    title: `Rules & Code of Conduct | ${SITE_CONFIG.name}`,
    description: `Official rules, flag format, scoring, and schedule for ${SITE_CONFIG.fullTitle}.`,
    url: "/rules",
  },
};

export default function RulesLayout({ children }) {
  return children;
}
