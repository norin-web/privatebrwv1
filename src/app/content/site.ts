export const site = {
  brand: "Private Browser",
  email: "laszloceo@medsun.store",
  operator: "",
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
  {
    key: "private",
    title: "Private browsing",
    description: "Open a private tab when you want a separate browsing session.",
    detail: "Switch between private and regular tabs from the tab view. Choose the browsing mode that suits what you're doing.",
    art: "private-mode.webp",
    screen: "home.webp",
    alt: "Private Browser tab switcher with Private mode selected",
    fullAlt: "Private Browser home screen showing the bottom navigation",
  },
  {
    key: "ad-block",
    title: "Ad Block",
    description: "Use built-in ad blocking for a cleaner browsing experience.",
    detail: "Ad Block is available directly on the browser's home screen. Turn it on when you want to reduce distracting ads while exploring sites.",
    art: "ad-block.webp",
    screen: "controls.webp",
    alt: "Ad Block enabled on the Private Browser home screen",
    fullAlt: "Private Browser home screen with the Ad Block control enabled",
  },
  {
    key: "speed",
    title: "Speed Boost",
    description: "Navigate between websites with quick access and smooth controls.",
    detail: "Speed Boost sits alongside the browser's other controls. The app is designed for quick navigation between the websites you use.",
    art: "speed-boost.webp",
    screen: "controls.webp",
    alt: "Speed Boost enabled on the Private Browser home screen",
    fullAlt: "Private Browser home screen with Speed Boost and Ad Block enabled",
  },
  {
    key: "tabs",
    title: "Tabs",
    description: "Keep multiple pages open and switch between them from one view.",
    detail: "See your open pages together, return to a site, or close the tabs you no longer need. The tab view keeps page previews within reach.",
    art: "tabs-mode.webp",
    screen: "home.webp",
    alt: "Private Browser tab switcher with regular tabs selected",
    fullAlt: "Private Browser home screen showing the tab control",
  },
  {
    key: "bookmarks",
    title: "Bookmarks",
    description: "Keep your favorite websites close for the next time you browse.",
    detail: "Use bookmarks to return to the pages you want to keep. Favorites on the home screen provide convenient access to familiar sites.",
    art: "favorites.webp",
    screen: "bookmarks.webp",
    alt: "Favorites area on the Private Browser home screen",
    fullAlt: "Private Browser bookmarks list",
  },
];

export const homeContent = {
  title: "Browse the web on your terms.",
  description: "Private tabs, built-in ad blocking, and convenient navigation. A browser made for your iPhone.",
  featuresTitle: "Everything within reach",
  featuresDescription: "The tools you use every day, right inside your browser.",
  privateTitle: "A separate space for private browsing",
  privateBody: "Choose Private when opening the tab view, and switch back to regular tabs whenever you need them.",
  privatePoints: ["Separate private and regular tab views", "Open and close tabs from the same screen"],
  tabsTitle: "Pick up where you left off",
  tabsBody: "Keep several websites in view, switch between open pages, and revisit your favorite sites.",
  tabsPoints: ["Quick access to open tabs", "Bookmarks for sites you want to revisit"],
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
    answer: "Ad Block is on the home screen. Use its switch to enable or disable built-in ad blocking.",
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
