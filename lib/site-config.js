/**
 * ============================================================
 *  SITE CONFIG
 * ============================================================
 *  Firm identity and contact details. This is the file to touch
 *  to rebrand the site. Fields marked TODO still need a real
 *  value from the firm before launch.
 * ============================================================
 */

export const siteConfig = {
  // --- Identity -------------------------------------------------
  firmName: "Chanakya Legal Associates",
  shortName: "Chanakya Legal",
  foundingYear: 2015,

  tagline: "Providing legal solutions in cyber, civil, and criminal matters.",
  metaDescription:
    "Chanakya Legal Associates is a Pimpri-Chinchwad based law firm advising on cyber, civil, criminal, family, property, and documentation matters across Pune and PCMC.",

  // --- Proprietors --------------------------------------------------
  proprietors: [
    {
      name: "Adv. Shivam",
      phoneDisplay: "+91 74886 76077",
      phoneHref: "tel:+917488676077",
    },
    {
      name: "Adv. Vilas Banare",
      phoneDisplay: "+91 77759 22553",
      phoneHref: "tel:+917775922553",
    },
    {
      name: "Adv. Saurabh Joshi",
    },
  ],

  // --- Contact ----------------------------------------------------
  email: "shivam06122@gmail.com",
  // Primary number used wherever a single phone is needed (WhatsApp default, structured data).
  phoneDisplay: "+91 74886 76077",
  phoneHref: "tel:+917488676077",
  whatsappNumber: "917488676077", // no + or spaces, used for wa.me links
  whatsappDefaultMessage:
    "Hello, I would like to schedule a consultation with Chanakya Legal Associates.",

  // --- Address ----------------------------------------------------
  address: {
    line1: "1st Floor, Watad Centre, Bhumkar Chowk",
    line2: "Shankar Kalat Nagar",
    city: "Pimpri-Chinchwad",
    state: "Maharashtra",
    postalCode: "411057",
    country: "India",
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Watad+Centre+Bhumkar+Chowk+Shankar+Kalat+Nagar+Pimpri-Chinchwad&output=embed",

  // TODO: confirm real office hours with the firm.
  officeHours: "Monday – Saturday, 10:00 AM – 7:00 PM",

  // --- SEO / structured data ---------------------------------------
  siteUrl: "https://law-firm-site-woad.vercel.app",
  keywords: [
    "law firm in Pimpri-Chinchwad",
    "advocate in Pimpri-Chinchwad",
    "cyber law advocate Pune",
    "criminal lawyer Pimpri-Chinchwad",
    "civil lawyer Pune",
    "property lawyer Pimpri-Chinchwad",
    "family lawyer Pune",
    "conveyance deed lawyer Pune",
  ],

  // Form submission — sign up free at https://web3forms.com and paste your key here
  web3formsAccessKey: "4865fad5-1d1c-479d-b8af-374b126c22c0",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/achievements", label: "Achievements" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];
