import type { Metadata } from "next";
import { articles } from "@/content/articles";
import { ArticleAccordion } from "@/components/article-accordion";
import { pageIntroductions } from "@/content/site";
import { IndexIntroduction } from "@/components/index-introduction";
export const metadata: Metadata = { title: pageIntroductions.articles.title };
export default function Articles() {
  return (
    <main id="main" className="site-shell index-page articles-page">
      <IndexIntroduction {...pageIntroductions.articles} />
      <ArticleAccordion articles={articles} />
    </main>
  );
}
