import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata = {
  title: "Register",
  description: `Create your individual or team account to compete in ${SITE_CONFIG.fullTitle}.`,
  alternates: { canonical: "/register" },
  openGraph: {
    title: `Register | ${SITE_CONFIG.name}`,
    description: `Register as an individual or team for ${SITE_CONFIG.fullTitle}.`,
    url: "/register",
  },
};

export default function RegisterLayout({ children }) {
  return children;
}
