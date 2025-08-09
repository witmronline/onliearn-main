export default {
  site: {
    title: "OnliLearn",
    description:
      "Carefully curated tools, guides, and strategies to help you earn money online — without the fluff.",
    url: "https://onlilearn.netlify.app",
    canonicalURL: "https://onlilearn.netlify.app",
    ogImage: "/assets/og/default-og.jpg", // Keep this path consistent in your public/assets folder
  },

  app: {
    deploy: false,
    blogSite: {
      enabled: false, // turns the site into a dedicated blog
      rewriteRules: {
        "/": "/blog/1",
        "/resources*": "to404", // ✅ now blocks /resources and /resources/abc
      },
    },
    themes: {
      light: "onliearnlight",
      dark: "onliearndark",
    },
    fonts: {
      headline: {
        name: "Poppins",
        weights: [100, 900], // or [100, 300, 500], or [300, 900]
      },
      body: {
        name: "Inter",
        weights: [100, 900],
      },
    },
  },

  branding: {
    twitter: "https://twitter.com/onlinearn",
    authorName: "Onlinearn",
    authorSameAs: ["https://www.example.com/profile/onlinearn"],
  },

  schema: {
    author: "Wit Auria",
    organization: {
      name: "OnliLearn",
      url: "https://onlilearn.com",
    },
    webSiteSchema: "https://onlilearn.netlify.app#website",
    personSchema: "https://onlilearn.netlify.app#person",
  },

  seo: {
    gaId: "G-D5VNJXJTW8", // Google Analytics
    googleVerificationToken: "aWYTqc62_o73mmbEX8wn97imQwK7seAsBTY4EThxH8Y", // Add this if you're verifying the domain for Search Console
    disableIndexing: false, // Set to false when launching live (true for dev preview)
    tags: ["make money online", "online income tools", "side hustle ideas"], // Useful fallback keywords
    sourceScripts: [], // Add external tracking or analytics scripts here if needed
  },

  pagination: {
    blog: 10,
    resources: 10,
  },

  redirects: {
    "/": "/blog",
    "/blog/tag": "/blog/tags",
    "/blog/category": "/blog/categories",
    "/resources": "/coming-soon",
  },

  navigation: [
    {
      label: "Blog",
      href: "/blog",
      available: true,
    },
    {
      label: "Resources",
      href: "/resources",
      available: true,
    },
    {
      label: "About & Contact",
      href: "/about",
      available: true,
    },
    {
      label: "Subscribe",
      href: "/subscribe",
      available: true,
    },
  ],

  footerLinks: [
    {
      title: "Navigation", // Default nav group
      links: [
        { label: "Blog", href: "/blog", available: true },
        { label: "Resources", href: "/resources", available: true },
        { label: "About", href: "/about", available: true },
        { label: "Subscribe", href: "/subscribe", available: true },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Top Tools", href: "/resources/tools", available: true },
        { label: "Courses", href: "/resources/courses", available: true },
        { label: "Themes", href: "/resources/themes", available: true },
      ],
    },
    {
      title: "Affiliates",
      links: [
        { label: "Join Our Program", href: "/affiliate", available: true },
        { label: "Referral Policy", href: "/referral-policy", available: true },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms of Service", href: "/terms", available: true },
        { label: "Privacy Policy", href: "/privacy", available: true },
        {
          label: "Contact",
          href: "mailto:contact@onlinearn.com",
          available: true,
        },
      ],
    },
  ],

  social: [
    {
      label: "Email",
      icon: "/assets/Shopify.com_Symbol_0.svg", // mdi-light--email-outline
      href: "mailto:contact@onlinearn.com",
      alt: "Send an email to OnliLearn",
    },
    {
      label: "Twitter",
      icon: "/assets/Shopify.com_Symbol_0.svg",
      href: "https://twitter.com/onlinearn",
      alt: "Follow OnliLearn on Twitter",
    },
    {
      label: "YouTube",
      icon: "/assets/Slack_Symbol_0.svg",
      href: "https://youtube.com/@onlinearn",
      alt: "Watch OnliLearn videos on YouTube",
    },
    {
      label: "LinkedIn",
      icon: "/assets/Slack_Symbol_0.svg",
      href: "https://linkedin.com/company/onlinearn",
      alt: "Connect with OnliLearn on LinkedIn",
    },
  ],
};
