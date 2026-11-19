"use client";

import { useState } from "react";
import type { Article } from "@/content/articles";
import { defaultLocale } from "@/content/site";

export function ArticleAccordion({ articles }: { articles: Article[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="article-index">
      {articles.map((article) => {
        const open = openId === article.id;
        const triggerId = `article-trigger-${article.id}`;
        const panelId = `article-summary-${article.id}`;
        return (
          <section className="article-item" key={article.id}>
            <h2 className="article-row-heading">
              <button
                type="button"
                className="article-row"
                id={triggerId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : article.id)}
              >
                <span className="article-category">{article.category}</span>
                <span>{article.title[defaultLocale]}</span>
                <span className="article-year">{article.year}</span>
              </button>
            </h2>
            <div
              className="article-panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!open}
              inert={!open}
              data-open={open}
            >
              <div className="article-panel-inner">
                <div className="article-summary-grid">
                  <div className="article-abstract">
                    <p>{article.summary}</p>
                    <a href={article.originalUrl} target="_blank" rel="noopener noreferrer">
                      Read Original Article
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
