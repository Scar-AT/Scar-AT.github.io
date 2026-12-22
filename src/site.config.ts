import type {
  FooterConfig,
  LinkConfig,
  ProfileConfig,
  SiteConfig,
} from "@/types"

export const SITE: SiteConfig = {
  title: "Scarlett AT",
  description: "MX Junior Developer",
  href: "https://scar-at.github.io",
  author: "Scarlett Ayon Tiznado",
  dir: "ltr",
  defaultPageImage: "/img/social-preview.png",
  defaultPostImage: "/img/social-preview.png",

  locale: {
    lang: "en-US",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "America/Mazatlan",
    },
  },

  // Table of contents depth, shared by any page that renders a TOC (blog posts, projects, etc)
  tocMaxDepth: 3,

  // Blog settings
  blog: {
    featuredPostCount: 3,
    postsPerPage: 8,
    shareActions: ["x"],
  },

  home: {
    careerHighlightCount: 4,
    updateCount: 3,
    publicationCount: 3,
    projectCount: 5,
  },

  // Theme settings
  favicon: "/favicon.ico",
  prerender: true,
  npmCDN: "https://cdn.jsdelivr.net/npm",

  // Content license
  // license: {
  //   label: "CC-BY-NC-4.0",
  //   href: "https://creativecommons.org/licenses/by-nc/4.0/",
  // },
}

export const PROFILE: ProfileConfig = {
  name: SITE.author,
  // othernames: "...",
  tagline: "Iterate, learn and improve",
  email: "scarlett.ayont@gmail.com",
  location: "Sinaloa, Mexico",
  pronouns: "she/her",
  // pronunciation:
  //   "My = /me/, Chiffon = /shi-FON/. I'm Chiffon in English-speaking context.",
  // hover or click on "links" to see all profile links supported. or search PROFILE_ICON_MAP in icon.config.ts, the keys are what used here
  links: {
    cv: "/doc/CV_Scarlett-Ayon-Tiznado.pdf",
    github: "https://github.com/Scar-AT",
    linkedin: "https://www.linkedin.com/in/scarlettat/",
  },
  // where the links above show up. true = that section's default set, false or
  // [] = none, or list keys in the order you want them. The header renders its
  // set as bare icons, so it defaults to a handful rather than everything.
  linksPlacement: {
    header: ["email", "cv", "github"],
    about: false,
    footer: false,
  },
}

export const NAV_LINKS: LinkConfig[] = [
  {
    href: "/projects",
    label: "Projects",
  },
  {
    href: "/blog",
    label: "Blog",
  },
  {
    href: "/now",
    label: "Now",
  },
]

export const NAVIGATION: LinkConfig[] = NAV_LINKS.map(({ href, label }) => ({
  href,
  label,
}))

export const FOOTER: FooterConfig = {
  credits: false,
  sourceCode: "https://github.com/Scar-AT/Scar-AT.github.io",
  footerLinks: [
    {
      href: "https://github.com/mychiffonn/myscholar",
      label: "Theme: Astro Scholar",
    },
  ],
}

if (import.meta.env.DEV && typeof window === "undefined") {
  const {
    FooterConfigSchema,
    ProfileConfigSchema,
    // PublicationConfigSchema,
    SiteConfigSchema,
  } = await import("@/schemas")
  SiteConfigSchema.parse(SITE)
  ProfileConfigSchema.parse(PROFILE)
  FooterConfigSchema.parse(FOOTER)
  // PublicationConfigSchema.parse(PUB_CONFIG)
}
