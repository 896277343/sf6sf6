type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  brand: {
    legalName: string;
    logoPath: string;
    logoUrl: string;
    socialLinks: string[];
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    hoursLong: string;
    hoursShort: string;
  };
  footer: {
    copyrightName: string;
    copyrightYears: string;
    summary: string;
  };
};

export const siteConfig: SiteConfig = {
  site_name: "SF6SF6",
  site_description: "SF6 gas handling equipment manufacturer for recovery, filling, analysis, leak detection, monitoring and regeneration.",
  site_domain: "https://sf6sf6.com",
  brand: {
    legalName: "SF6SF6",
    logoPath: "/pics/products/sf6-service-carts.webp",
    logoUrl: "/pics/products/sf6-service-carts.webp",
    socialLinks: [],
  },
  contact: {
    phone: "+86 371 68988008",
    email: "sales@sf6relations.com",
    address: "Zhengzhou, Henan, China",
    hoursLong: "Monday - Friday: 9:00 AM - 6:00 PM",
    hoursShort: "Mon-Fri: 9:00-18:00",
  },
  footer: {
    copyrightName: "SF6SF6",
    copyrightYears: "2026",
    summary: "Equipment for responsible SF6 gas handling throughout the gas lifecycle.",
  },
};
