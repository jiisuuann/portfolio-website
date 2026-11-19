import type { LocalizedText } from "./types";
export type Article = {
  id: string;
  category: string;
  title: LocalizedText;
  year: string;
  summary: string;
  originalUrl: string;
  translations: Partial<Record<"en" | "ko", string>>;
};
// User-approved titles, original titles, abstracts and URLs. No full translations.
export const articles: Article[] = [
  {
    "id": "haribo-2024",
    "title": {
      "en": "HARIBO: Building an Emotional Brand Beyond Candy",
      "ko": "달콤한 스낵을 넘어 행복을 선점하는 브랜딩, 하리보"
    },
    "category": "Brand Strategy",
    "year": "2024",
    "summary": "Explores how HARIBO built a globally recognized confectionery brand through its iconic Goldbears, century-long heritage, and emotional promise of happiness, demonstrating how consistent brand identity can create lasting consumer connections.",
    "originalUrl": "https://bemyb.kr/contents/?idx=18423741&bmode=view",
    "translations": {}
  },
  {
    "id": "trend-guide-2023",
    "title": {
      "en": "A Strategic Guide to Identifying and Applying Trends",
      "ko": "브랜드를 위한 트렌드 가이드"
    },
    "category": "Industry Trends",
    "year": "2023",
    "summary": "Examines how brands can interpret emerging trends beyond short-term popularity, considering consumer behavior, social change, and external factors such as policies and regulations to identify meaningful strategic opportunities.",
    "originalUrl": "https://bemyb.kr/contents/?idx=16891976&bmode=view",
    "translations": {}
  },
  {
    "id": "paris-2024",
    "title": {
      "en": "Paris 2024: Branding a Global Cultural Experience",
      "ko": "2024 파리 올림픽 D-2, 브랜드로 완벽 정리하기"
    },
    "category": "Branding & Culture",
    "year": "2024",
    "summary": "Analyzes how the Paris 2024 Olympics used visual identity, French cultural heritage, historic venues, and inclusive design to create a distinctive global event brand that connects sport, art, and national identity.",
    "originalUrl": "https://bemyb.kr/contents/?idx=49697256&bmode=view",
    "translations": {}
  },
  {
    "id": "content-strategy-2023",
    "title": {
      "en": "Building Brand Equity Through Content",
      "ko": "콘텐츠로 한 해를 쌓아온 브랜드"
    },
    "category": "Content Strategy",
    "year": "2023",
    "summary": "Examines how brands such as Eyesmag build long-term value by consistently developing editorial content, collaborations, and cultural experiences, transforming accumulated storytelling into recognizable brand assets.",
    "originalUrl": "https://bemyb.kr/contents/?idx=17157448&bmode=view",
    "translations": {}
  },
  {
    "id": "h2-2023",
    "title": {
      "en": "H2 2023 Branding Insights: A Market Review",
      "ko": "2023년 하반기 브랜딩 인사이트"
    },
    "category": "Brand Insights",
    "year": "2023",
    "summary": "Synthesizes branding developments from the second half of 2023 through interviews, brand features, and monthly selections, highlighting how distinct positioning, technological capabilities, and focused communication contribute to brand differentiation.",
    "originalUrl": "https://bemyb.kr/contents/?idx=17321349&bmode=view",
    "translations": {}
  },
  {
    "id": "november-2023",
    "title": {
      "en": "November 2023 Brand Insights: Kolon Sport",
      "ko": "2023년 11월의브랜드"
    },
    "category": "Brand Curation",
    "year": "2023",
    "summary": "Reviews notable brands across fashion, food, design, entertainment, and lifestyle, featuring Kolon Sport alongside Matin Kim, Kimgane, DDP Design Store, T1, and MSCHF to examine emerging brand experiences and cultural relevance.",
    "originalUrl": "https://bemyb.kr/contents/?idx=17062379&bmode=view",
    "translations": {}
  },
  {
    "id": "january-2024",
    "title": {
      "en": "January 2024 Brand Insights",
      "ko": "2024년 1월의브랜드"
    },
    "category": "Brand Curation",
    "year": "2024",
    "summary": "Curates notable brand developments from January 2024, examining how brands across consumer industries attracted attention through timely initiatives, differentiated experiences, and responses to changing market preferences.",
    "originalUrl": "https://bemyb.kr/contents/?idx=17846004&bmode=view",
    "translations": {}
  },
  {
    "id": "brand-awards-2023",
    "title": {
      "en": "2023 Brand of the Year: Insights and Evaluation",
      "ko": "2023년 올해의브랜드 어워즈"
    },
    "category": "Brand Research",
    "year": "2023",
    "summary": "Presents a collaborative Brand of the Year initiative combining community perspectives, evaluations by nine industry experts, and trend analysis to identify noteworthy brands and reflect on their relevance in 2023.",
    "originalUrl": "https://bemyb.kr/contents/?idx=17374190&bmode=view",
    "translations": {}
  },
  {
    "id": "genesis-2023",
    "title": {
      "en": "August 2023 Brand Insights: Genesis",
      "ko": "2023년 8월의브랜드"
    },
    "category": "Branding",
    "year": "2023",
    "summary": "Examines how Genesis established a distinctive position in the luxury automotive market through its signature design language, Korean cultural heritage, and carefully curated brand experiences. From its Two-Line lighting identity to Genesis House New York, the article explores how design and cultural storytelling can strengthen brand differentiation.",
    "originalUrl": "https://bemyb.kr/contents/?idx=16183933&bmode=view",
    "translations": {}
  },
  {
    "id": "issue-180-2023",
    "title": {
      "en": "How Brands Shape Expectations for the Year Ahead",
      "ko": "2024년이라는 키워드를 선점하라"
    },
    "category": "Brand Strategy",
    "year": "2023",
    "summary": "Explores how brands and influential evaluation platforms use forward-looking rankings, guides, and awards to shape consumer expectations and industry conversations ahead of a new year.",
    "originalUrl": "https://bemyb.kr/contents/?idx=16964369&bmode=view",
    "translations": {}
  }
];
