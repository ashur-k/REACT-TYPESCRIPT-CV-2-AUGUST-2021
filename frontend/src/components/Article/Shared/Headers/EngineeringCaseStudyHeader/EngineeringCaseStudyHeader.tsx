import { CalendarDays, Clock3, FileText, Code2 } from "lucide-react";
import type { BlogArticle } from "../../../../../redux/interfaces/BlogArticleInterface";
import "./EngineeringCaseStudyHeader.css";
import formatTitle from "./FormatTitle";

interface EngineeringCaseStudyArticle {
  article_title: string;
  published_at: string;
  article_overview: string;
  banner_image_path: string;
  requirements: string[];
}

interface EngineeringCaseStudyHeaderProps {
  article: BlogArticle;
  readingTime: number;
  wordCount: number;
  codeExampleCount: number;
}

const EngineeringCaseStudyHeader = ({
  article,
  readingTime,
  wordCount,
  codeExampleCount,
}: EngineeringCaseStudyHeaderProps) => {
  return (
    <header className="engineering-case-study-header">
      <div className="engineering-case-study-header__container">
        {/* Top label */}
        <div className="engineering-case-study-header__top">
          <span className="engineering-case-study-header__label">ENGINEERING CASE STUDY</span>
        </div>

        {/* Article title */}
        <div className="engineering-case-study-header__title">
          <h1>{formatTitle(article.article_title)}</h1>
        </div>

        {/* Hero image - only show if available and visible */}
        {article.is_banner_image_visible && article.banner_image_path && (
          <div className="engineering-case-study-header__image">
            <img src={article.banner_image_path} alt="Engineering project planning workspace" />
          </div>
        )}

        {/* Technology stack */}
        {article.requirements.length > 0 && (
          <section className="engineering-case-study-technology">
            <h2>Technology Stack</h2>

            <div className="engineering-case-study-technology-list">
              {article.requirements.map((technology, index) => (
                <span
                  key={`${technology}-${index}`}
                  className="engineering-case-study-technology-item"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Article overview / intro text */}
        <div className="engineering-case-study-overview">
          {article.article_overview
            .split(/\n\s*\n/)
            .filter((paragraph) => paragraph.trim().length > 0)
            .map((paragraph, index) => (
              <p key={index}>{paragraph.trim()}</p>
            ))}
        </div>

        {/* Metadata row */}
        <div className="engineering-case-study-header__metadata">
          <div className="engineering-case-study-header__metadata-item">
            <div className="engineering-case-study-header__metadata-label">
              <CalendarDays />
              <span>PUBLICATION DATE</span>
            </div>
            <strong>{article.published_at ?? "Not yet published"}</strong>
          </div>

          <div className="engineering-case-study-header__metadata-divider" />

          <div className="engineering-case-study-header__metadata-item">
            <div className="engineering-case-study-header__metadata-label">
              <Clock3 />
              <span>READING TIME</span>
            </div>
            <strong>{readingTime} min read</strong>
          </div>

          <div className="engineering-case-study-header__metadata-divider" />

          <div className="engineering-case-study-header__metadata-item">
            <div className="engineering-case-study-header__metadata-label">
              <FileText />
              <span>ARTICLE LENGTH</span>
            </div>
            <strong>{wordCount.toLocaleString()} words</strong>
          </div>

          <div className="engineering-case-study-header__metadata-divider" />

          <div className="engineering-case-study-header__metadata-item">
            <div className="engineering-case-study-header__metadata-label">
              <Code2 />
              <span>CODE EXAMPLES</span>
            </div>
            <strong>{codeExampleCount} snippets</strong>
          </div>
        </div>
      </div>
    </header>
  );
};

export default EngineeringCaseStudyHeader;
