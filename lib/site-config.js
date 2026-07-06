/**
 * ============================================================
 *  SITE CONFIG — PLACEHOLDER DATA
 * ============================================================
 *  Everything below is DUMMY content used only to build and
 *  preview the site. Replace every value here with the real
 *  firm details before going live. This is the ONLY file you
 *  should need to touch to rebrand the entire site.
 * ============================================================
 */

export const siteConfig = {
  // --- Identity -------------------------------------------------
  firmName: "Dummy Name Legal",
  shortName: "Dummy Legal",
  founderName: "Adv. Dummy Name",
  founderCredentials: "B.A. LL.B (Hons.), Dummy Law College, Pune",
  founderBio:
    "Dummy Name founded the firm after several years advising businesses and individuals across Western Maharashtra on commercial, property, and civil matters. Their approach is straightforward: explain the law in plain terms, set realistic expectations, and stay reachable through the life of a matter.",
  enrolledWith: "Bar Council of Maharashtra & Goa (Placeholder Enrollment No. MAH/0000/2016)",
  foundingYear: 2016,

  tagline: "Clear counsel. Considered outcomes.",
  metaDescription:
    "Dummy Name Legal is a Pune-based law firm advising individuals and businesses on corporate, property, family, and civil matters. Schedule a consultation today.",

  // --- Contact ----------------------------------------------------
  email: "contact@dummy.example.com",
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsappNumber: "910000000000", // no + or spaces, used for wa.me links
  whatsappDefaultMessage:
    "Hello, I would like to schedule a consultation with Dummy Name Legal.",

  // --- Address (real public landmark, used so the map embed resolves) ----
  address: {
    line1: "Near Pune District Court",
    line2: "Shivajinagar",
    city: "Pune",
    state: "Maharashtra",
    postalCode: "411005",
    country: "India",
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Pune+District+Court+Shivajinagar+Pune&output=embed",

  officeHours: "Monday – Saturday, 10:00 AM – 7:00 PM",

  // --- SEO / structured data ---------------------------------------
  siteUrl: "https://law-firm-site.vercel.app", // update after deployment
  keywords: [
    "law firm in Pune",
    "advocate in Pune",
    "legal consultant Pune",
    "civil lawyer Pune",
    "property lawyer Pune",
    "corporate lawyer Pune",
    "family lawyer Pune",
  ],

  // --- Social / external ---------------------------------------------
  linkedin: "https://www.linkedin.com/",

  // Form submission — sign up free at https://web3forms.com and paste your key here
  web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/achievements", label: "Achievements" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];
