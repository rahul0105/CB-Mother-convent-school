import SchoolSite from "@/components/SchoolSite";

// "/hi" = Hindi version of the same site
export const metadata = {
  title: "सी.बी. मदर कॉन्वेंट स्कूल, गाज़ीपुर | नर्सरी से कक्षा 8",
  description: "सी.बी. मदर कॉन्वेंट स्कूल, गाज़ीपुर (उ.प्र.): नर्सरी से कक्षा 8। सत्र 2027-28 के लिए प्रवेश जारी।",
};

export default function HindiHome() {
  return <SchoolSite lang="hi" />;
}
