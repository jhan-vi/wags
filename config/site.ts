export const siteConfig = {
  name: "Wags",
  url: "https://hedgineer.io/wags",
  getStartedUrl: "https://hedgineer.io/wags",
  ogImage: "https://hedgineer.io/og-wags.jpg",
  description:
    "Your right hand man for hedge fund analytics. A free, open-source AI plugin that brings deep domain expertise to fundamental hedge funds.",
  links: {
    twitter: "https://twitter.com/hedgineer",
    github: "https://github.com/Hedgineer/wags",
    email: "mailto:hello@hedgineer.io",
    hedgineer: "https://hedgineer.io",
  },
  stats: {
    skills: 6,
    commands: 3,
    sectors: 10,
    reportTemplates: 5,
  },
};

export type SiteConfig = typeof siteConfig;
