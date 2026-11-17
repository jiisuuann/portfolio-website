// Verified against source/Jisu An_Portfolio.pdf, pages 1–2.
export const profile = {
  name: "Jisu An",
  wordmark: "JIISUUANN",
  email: "jiisuuann@gmail.com",
  introduction: "Turning insights into meaningful experiences and value.",
  focus:
    "Exploring how people connect with technology, brands, and services—and how those connections can create better experiences.",
  biography: [
    "My background in architecture shaped an interest in the relationship between people and space, while product design expanded that perspective to the moments where people interact with brands and services.",
    "Through projects spanning strategy to execution, I have worked across both visible design outcomes and the underlying systems that shape user experiences.",
    "Currently exploring how research and business analytics can be applied to improve products, services, and operations.",
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jiisuuann" },
    { label: "Medium", href: "https://medium.com/@jiisuuann" },
    { label: "Naver Blog", href: "https://blog.naver.com/studio_lean" },
  ],
};

// Editorial groupings of the documented work, not additional projects or services.
export const disciplines = [
  {
    id: "strategy",
    number: "01",
    title: "Strategy & research",
    description:
      "Framing problems through market research, user insights, and a clear direction.",
    detail: "Research · Market analysis · UX analysis",
  },
  {
    id: "product",
    number: "02",
    title: "Product & experience",
    description:
      "Connecting people, products, and services through thoughtful interactions.",
    detail: "Product strategy · UX/UI · Experience design",
  },
  {
    id: "brand",
    number: "03",
    title: "Brand & identity",
    description:
      "Translating a brand’s core idea into a consistent visual and physical experience.",
    detail: "Brand strategy · Identity · Brand experience",
  },
] as const;
