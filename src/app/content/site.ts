export const site = {
  brand: "Private Browser",
  email: "laszloceo@medsun.store",
  operator: "MED-SUN Korlatolt Felelossegu Tarsasag",
  address: "Jókai M. utca 8., Balatonlelle, Somogy vármegye 8638, Hungary",
  storeName: "Private Web Browser - Internet",
  appId: "6761774081",
  appUrl: "https://apps.apple.com/app/id6761774081",
  compatibility: "iOS 17.6 or later",
  appDescription: "A browser for iPhone with private tabs, built-in ad blocking, quick navigation, and bookmarks.",
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/app", label: "App" },
  { to: "/about", label: "About" },
  { to: "/support", label: "Support" },
  { to: "/contact", label: "Contact" },
];

export const features = [
  { key: "private", title: "Private browsing", description: "Open private tabs for a separate browsing session." },
  { key: "ad-block", title: "Ad Block", description: "Reduce distracting ads with built-in ad blocking." },
  { key: "speed", title: "Speed Boost", description: "Move between websites with quick navigation and smooth controls." },
  { key: "tabs", title: "Tabs", description: "View your open pages together and switch between them." },
  { key: "bookmarks", title: "Bookmarks", description: "Save favorite websites for easy access later." },
];

export const screens = {
  browse: { name: "browse-screen.webp", alt: "Private Browser displaying a technology news website with its browser toolbar" },
} as const;

export const homeContent = {
  title: "Browse the web on your terms.",
  description: "Private tabs, built-in ad blocking, and convenient navigation. A browser made for your iPhone.",
  featuresTitle: "Everything within reach",
  featuresDescription: "The tools you use every day, right inside your browser.",
  faqTitle: "Frequently asked questions",
  ctaTitle: "Take Private Browser with you.",
  ctaDescription: "Discover a more convenient way to explore the web on your iPhone.",
};

export const faq = [
  {
    question: "How do I download Private Browser?",
    answer: "Open the App Store using the Download button on this website. Private Browser is available for iPhone.",
  },
  {
    question: "How do I start a private browsing session?",
    answer: "Open the tab view with the overlapping-squares button in the browser toolbar. Select Private and open a tab.",
  },
  {
    question: "Where do I find Ad Block?",
    answer: "Use the Ad Block control in the browser to enable or disable built-in ad blocking.",
  },
  {
    question: "How do I switch between open pages?",
    answer: "Tap the tabs button in the browser toolbar to see your open pages. Select the page you want to return to, or close a tab from its preview.",
  },
  {
    question: "How do I open my bookmarks?",
    answer: "Use the bookmarks button in the browser toolbar to access saved pages. You can also use favorites from the home screen.",
  },
  {
    question: "Which iPhone software version do I need?",
    answer: "The App Store lists iOS 17.6 or later as the minimum iPhone software requirement.",
  },
];
