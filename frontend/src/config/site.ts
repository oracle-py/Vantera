/**
 * Vantera website content.
 *
 * Everything visitors read, every contact detail and every image or video
 * reference lives in this file. Edit the values here; the page updates itself.
 */
import fieldImage from "@/assets/field.webp";
import heroImage from "@/assets/hero.webp";
import produceImage from "@/assets/produce.webp";

export type Status = "current" | "planned";

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  type: "image" | "video";
  /** Path or URL of the real photo or video. Leave "" until you have one. */
  src: string;
  /** Optional still image shown before a video plays. */
  poster?: string;
  /** Short description of what the media shows, for screen readers. */
  alt: string;
};

export type ContactDetails = {
  /** e.g. "hello@example.com". Leave "" to hide the email link. */
  email: string;
  /** e.g. "+234 800 000 0000". Leave "" to hide the telephone link. */
  phone: string;
  /** e.g. "+234 800 000 0000". Leave "" to hide the WhatsApp link. */
  whatsapp: string;
  location: string;
};

export const site = {
  name: "Vantera",
  legalName: "Vantera Agritech Limited",
  tagline: "Agricultural technology and engineering solutions.",

  /** Path or URL of the logo file. Leave "" to show the text wordmark. */
  logo: { src: "/vanteralogoicon.png", alt: "Vantera Agritech Limited" },

  seo: {
    title: "Vantera Agritech — Agricultural technology and engineering in Nigeria",
    description:
      "Vantera develops agricultural technologies and delivers engineering solutions that help preserve produce, improve farm operations and protect agricultural value.",
  },

  primaryCta: { label: "Discuss Your Project", href: "#contact" },

  nav: [
    { label: "About", href: "#about" },
    { label: "EvaFresh", href: "#evafresh" },
    { label: "Services", href: "#services" },
    { label: "Progress", href: "#progress" },
    { label: "Gallery", href: "#gallery" },
    { label: "Who we serve", href: "#who-we-serve" },
    { label: "Contact", href: "#contact" },
  ],

  contact: {
    email: "vanteraagritech@gmail.com",
    phone: "07066885093",
    whatsapp: "07066885093",
    location: "Nigeria",
  } satisfies ContactDetails as ContactDetails,

  hero: {
    eyebrow: "Agricultural technology · Nigeria",
    headline: "Practical technology. Stronger agriculture.",
    text: "Vantera develops agricultural technologies and delivers engineering solutions that help preserve produce, improve farm operations and protect agricultural value.",
    secondaryCta: { label: "Explore EvaFresh", href: "#evafresh" },
    image: {
      src: heroImage,
      alt: "A farmer sorting freshly harvested tomatoes and peppers into crates beside a vegetable field",
      width: 1600,
      height: 900,
    },
    focus: ["Produce preservation", "Environmental monitoring", "Custom engineering"],
  },

  about: {
    eyebrow: "About Vantera",
    heading: "Engineering built around the realities of the farm.",
    text: "Vantera Agritech Limited brings together agricultural engineering, product development and practical field experience. We build solutions for the challenges farmers and agricultural businesses face, with an emphasis on usability, accessibility and dependable operation.",
    image: {
      src: fieldImage,
      alt: "Two people examining healthy cassava leaves in a field",
      width: 960,
      height: 1200,
    },
    statusLabels: { current: "Current focus", planned: "Planned growth area" },
    areas: [
      {
        icon: "engineering",
        title: "Engineering & Products",
        text: "Agricultural equipment, preservation systems, monitoring technologies and customised engineering.",
        status: "current" as Status,
      },
      {
        icon: "operations",
        title: "Agricultural Operations",
        text: "A growth area encompassing farming, produce handling and preservation services.",
        status: "planned" as Status,
      },
      {
        icon: "advisory",
        title: "Advisory & Client Services",
        text: "Technical guidance, project planning, installation, maintenance and training.",
        status: "current" as Status,
      },
    ],
  },

  evafresh: {
    eyebrow: "Featured brand · EvaFresh",
    heading: "Preservation within reach.",
    text: "EvaFresh is Vantera’s produce preservation brand. It combines cooling with temperature, humidity and CO₂ monitoring to support better storage conditions. Our goal is to make preservation accessible through shared storage for smallholder farmers, alongside customised cold-storage installations for agricultural businesses.",
    image: {
      src: produceImage,
      alt: "Baskets and crates of fresh tomatoes, peppers, okra and leafy greens",
      width: 1200,
      height: 900,
    },
    monitoringLabel: "What EvaFresh monitors",
    monitoring: ["Temperature", "Humidity", "CO₂"],
    statusLabels: {
      current: "For customer installations",
      planned: "Service model in development",
    },
    offerings: [
      {
        title: "Custom Cold Storage",
        text: "Design and construction services for customers purchasing systems for their own operations.",
        status: "current" as Status,
      },
      {
        title: "Shared Preservation",
        text: "A service model being developed so farmers can access storage without purchasing an entire system.",
        status: "planned" as Status,
      },
    ],
  },

  services: {
    eyebrow: "Engineering services",
    heading: "From first design to dependable operation.",
    items: [
      { icon: "coldStorage", title: "Cold-storage design and construction" },
      { icon: "monitoring", title: "Environmental monitoring and control" },
      { icon: "custom", title: "Custom agricultural engineering" },
      { icon: "installation", title: "System installation and commissioning" },
      { icon: "maintenance", title: "Maintenance and technical support" },
    ],
    cta: {
      heading: "Tell us what you need to build.",
      label: "Discuss Your Project",
      href: "#contact",
    },
  },

  progress: {
    eyebrow: "Progress and experience",
    heading: "Where we are today.",
    statements: [
      "Working EvaFresh preservation prototype built.",
      "Prototype showcased at innovation competitions and exhibitions.",
      "Prospective customers have expressed interest in purchasing cold-storage design and construction services.",
    ],
    experienceNote: {
      label: "Team experience",
      text: "Our engineers also bring cold-storage construction experience gained in their roles as staff at Green Eden Farms Limited.",
    },
  },

  gallery: {
    eyebrow: "Prototype gallery",
    heading: "The EvaFresh prototype.",
    /**
     * To publish a gallery item, put the file's path or URL in `src`.
     * Items with an empty `src` appear as labelled placeholders in the
     * preview only and are hidden on the published site.
     */
    items: [
      {
        id: "prototype-photo",
        title: "EvaFresh prototype",
        description: "The working EvaFresh preservation prototype.",
        type: "video",
        src: "/media/prototype-1-browser.mp4",
        poster: "/media/prototype-1-browser-poster.jpg",
        alt: "The EvaFresh preservation prototype",
      },
      {
        id: "prototype-video",
        title: "EvaFresh prototype",
        description: "A walkthrough of the prototype in operation.",
        type: "video",
        src: "/media/prototype-2.mp4",
        poster: "/media/prototype-2-poster.jpg",
        alt: "Video walkthrough of the EvaFresh prototype",
      },
      {
        id: "components-photo",
        title: "System components and controls",
        description: "Cooling, sensing and control components of the prototype.",
        type: "image",
        src: "/media/prototype-3-web.jpg",
        alt: "Components and controls of the EvaFresh prototype",
      },
      {
        id: "controls-photo",
        title: "System components and controls",
        description: "The monitoring display for temperature, humidity and CO₂.",
        type: "video",
        src: "/media/prototype-4-browser.mp4",
        poster: "/media/prototype-4-browser-poster.jpg",
        alt: "Monitoring display of the EvaFresh prototype",
      },
      {
        id: "exhibition-photo",
        title: "Exhibition demonstrations",
        description: "The prototype on show at an exhibition.",
        type: "image",
        src: "/media/prototype-5.jpg",
        alt: "The EvaFresh prototype at an exhibition",
      },
      {
        id: "exhibition-video",
        title: "Exhibition demonstrations",
        description: "A demonstration of the prototype to visitors.",
        type: "image",
        src: "/media/prototype-6.jpg",
        alt: "EvaFresh prototype demonstration at an exhibition",
      },
    ] as GalleryItem[],
  },

  audiences: {
    eyebrow: "Who we serve",
    heading: "Built for the people who move produce.",
    items: [
      { icon: "farmers", title: "Smallholder farmers and cooperatives" },
      { icon: "traders", title: "Produce traders and aggregators" },
      { icon: "farms", title: "Farms and agricultural businesses" },
      { icon: "processors", title: "Processors and distributors" },
    ],
  },

  contactSection: {
    eyebrow: "Contact",
    heading: "Let’s discuss your agricultural project.",
    text: "Speak with Vantera about cold storage, monitoring systems or a customised engineering solution.",
    labels: { email: "Email", phone: "Telephone", whatsapp: "WhatsApp", location: "Location" },
    /** Text pre-filled when a visitor opens WhatsApp or email. */
    whatsappMessage: "Hello Vantera, I would like to discuss an agricultural project.",
    emailSubject: "Project enquiry",
  },

  footer: {
    brandNote: "EvaFresh is a brand of Vantera Agritech Limited.",
  },
};
