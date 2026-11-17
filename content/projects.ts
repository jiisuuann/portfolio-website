export const categories = ["All work", "Strategy", "Product", "Brand"] as const;
export type Category = (typeof categories)[number];
export type ProjectCategory = Exclude<Category, "All work">;

export type ProjectImage = {
  name: string;
  alt: string;
  caption: string;
};
export type ProjectSection = {
  number: string;
  label: string;
  title: string;
  body: string;
  images: ProjectImage[];
};
export type Project = {
  slug: string;
  title: string;
  year: string;
  categories: ProjectCategory[];
  subtitle: string;
  description: string;
  duration: string;
  role: string;
  contribution: string;
  coverAlt: string;
  sourcePages: string;
  note?: string;
  sections: ProjectSection[];
};

// Factual copy and artwork: original portfolio pages 19–37. See provenance doc.
export const projects: Project[] = [
  {
    slug: "clucid",
    title: "Clucid",
    year: "2025–26",
    categories: ["Strategy", "Product"],
    subtitle: "Finding the words that connect us.",
    description:
      "Clucid is an AI (LLM)-powered terminology discovery service designed to bridge communication gaps between IT and business professionals.",
    duration: "Aug–Sep 2025 / Feb 2026–present",
    role: "Team Lead & PM",
    contribution: "60%",
    coverAlt:
      "Clucid’s terminology search interface on a laptop, with floating keyword cards.",
    sourcePages: "19–24",
    sections: [
      {
        number: "01",
        label: "Research & direction",
        title: "A shared language starts with a shared understanding.",
        body: "Workplace communication research, user interviews, and competitive analysis informed Clucid’s core scenarios and product structure. I defined the service direction, web-based UX flow, feature architecture, and MVP scope, collaborating on UI design and iterations.",
        images: [
          {
            name: "research",
            alt: "Clucid research board with pain points, interview insights, competitive positioning, and target personas.",
            caption:
              "Problem framing, competitive positioning, and target user scenarios.",
          },
        ],
      },
      {
        number: "02",
        label: "Search experience",
        title: "You don’t need the exact word to find it.",
        body: "Keyword, text, and image-based search scenarios make terminology easier to discover, even when someone only knows the situation or has a screenshot. Definitions are paired with usage, context, and related concepts.",
        images: [
          {
            name: "experience",
            alt: "Clucid’s search landing page and three principles: unified information, multiple search methods, and contextual definitions.",
            caption:
              "One place to discover terminology across professional fields.",
          },
          {
            name: "search",
            alt: "Clucid keyword and natural-language search screens, including a splash screen definition and a CI/CD keyword card.",
            caption:
              "Search by keyword, describe a situation, or use an image.",
          },
        ],
      },
      {
        number: "03",
        label: "Service structure",
        title: "From a single search to an expanding knowledge base.",
        body: "I planned keyword requests, bookmarks, and badges to support an expandable user experience. Content and community features were also planned for long-term operation and user engagement.",
        images: [
          {
            name: "growth",
            alt: "Clucid account interface showing a collection of achievement badges.",
            caption:
              "Planned features for saving knowledge and encouraging continued use.",
          },
          {
            name: "community",
            alt: "Clucid content library and professional community interface.",
            caption:
              "Content and community concepts supporting the wider service.",
          },
        ],
      },
    ],
  },
  {
    slug: "plort",
    title: "Plort",
    year: "2024",
    categories: ["Strategy", "Product", "Brand"],
    subtitle: "A new way to connect with plants.",
    description:
      "Plort, a combination of Plant and Port, is an object-based project that reimagines the relationship-building experience between people and their companion plants.",
    duration: "Mar–Dec 2024",
    role: "PM & Designer",
    contribution: "100%",
    coverAlt:
      "Plort’s off-white plant communication objects: a circular platform, a sensor, and a handheld device with coral accents.",
    sourcePages: "25–31",
    sections: [
      {
        number: "01",
        label: "Research & concept",
        title: "Beyond one-way care.",
        body: "Market and consumer research explored the psychology behind ornamental plant ownership. Identifying the limitations of one-way care behaviors led to a concept centered on emotional connection and a new relationship between people and plants.",
        images: [
          {
            name: "research",
            alt: "Plort market and consumer research, emotional relationship framework, and connected product structure.",
            caption:
              "Research and concept development across product, app, and brand.",
          },
        ],
      },
      {
        number: "02",
        label: "Physical interaction",
        title: "Three objects. New possibilities for interaction.",
        body: "I defined multiple interaction scenarios for building relationships with plants, then developed the concept and design strategy with usability and form in mind. Stage, Transfer, and Node connect the physical product experience to the service.",
        images: [
          {
            name: "interaction",
            alt: "Coral line drawings illustrating Stage, Transfer, and Node interaction scenarios with plants and a phone.",
            caption:
              "Interaction scenarios connecting plants, objects, and the companion app.",
          },
          {
            name: "objects",
            alt: "Three Plort product renders labeled Stage, Transfer, and Node.",
            caption: "Stage / Transfer / Node — the physical product family.",
          },
        ],
      },
      {
        number: "03",
        label: "Companion app",
        title: "The connection continues on screen.",
        body: "I planned a companion app connected to the objects to create a new user experience and deepen interaction with plants. Product–app interaction, UX flows, and core features were considered together.",
        images: [
          {
            name: "app",
            alt: "Plort companion app mockups displaying plant information, charts, and device connections.",
            caption: "A device-connected plant communication app.",
          },
          {
            name: "connected",
            alt: "Plort’s Transfer object alongside mobile interfaces for connected interaction.",
            caption:
              "A continuous experience between the physical object and the app.",
          },
        ],
      },
      {
        number: "04",
        label: "Brand system",
        title: "One identity, from product to service.",
        body: "A cohesive branding strategy connects the physical product and digital service, with consideration for real-world commercialization. The identity system brings together color, typography, and the Plort wordmark.",
        images: [
          {
            name: "identity",
            alt: "Plort identity guidelines with coral, black, gray, and white colors, typography, and paired-circle logo variations.",
            caption: "Plort’s original color, typography, and identity system.",
          },
        ],
      },
    ],
  },
  {
    slug: "planty",
    title: "Planty",
    year: "2024",
    categories: ["Strategy", "Brand"],
    subtitle: "Small plants. A more lively everyday.",
    description:
      "Planty is a fictional gardening lifestyle brand that brings small plants into everyday life to create a more lively and enjoyable routine.",
    duration: "Mar–Jun 2024",
    role: "PM & Designer",
    contribution: "80%",
    coverAlt:
      "Planty’s green and yellow gardening posters displayed outdoors among climbing plants.",
    sourcePages: "32–37",
    note: "Fictional gardening lifestyle brand",
    sections: [
      {
        number: "01",
        label: "Brand strategy",
        title: "Making room for plants in everyday life.",
        body: "Market, consumer, and competitive research informed a differentiated brand strategy. The work developed from positioning and target personas into naming, core values, brand story, and a visual identity system.",
        images: [
          {
            name: "strategy",
            alt: "Planty brand strategy boards with positioning, personas, naming, core values, and a colorful visual identity system.",
            caption:
              "From research and positioning to brand identity and messaging.",
          },
        ],
      },
      {
        number: "02",
        label: "Identity & applications",
        title: "A brand that grows across touchpoints.",
        body: "The brand identity and BX system extend across key touchpoints, from printed collateral and product packaging to the website and physical signage. Plant-inspired graphic elements and the original color palette connect the applications.",
        images: [
          {
            name: "collateral",
            alt: "Planty stationery and brand collateral with plant-inspired geometric graphics in brown, cream, green, and coral.",
            caption:
              "Brand collateral — a coordinated family of printed materials.",
          },
          {
            name: "packaging",
            alt: "Planty’s yellow, blue, and coral product boxes with white plant graphics and a kraft shipping box with green branded tape.",
            caption:
              "Product packaging — expressive graphics and everyday materials.",
          },
          {
            name: "website",
            alt: "Planty website concept with a gardening community page, content cards, and colorful leaf-shaped category tabs.",
            caption: "Website — the brand’s digital experience.",
          },
          {
            name: "signage",
            alt: "Two Planty signage applications: a geometric brown storefront sign and a rounded green sign beside a bench.",
            caption: "Signage — bringing the identity into physical space.",
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function parseCategory(value: string | string[] | undefined): Category {
  const input = Array.isArray(value) ? value[0] : value;
  return (
    categories.find(
      (category) => category.toLowerCase() === input?.toLowerCase(),
    ) ?? "All work"
  );
}
