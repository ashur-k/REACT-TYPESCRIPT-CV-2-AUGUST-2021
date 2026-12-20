import type { BlogArticle } from "../../../redux/interfaces/BlogArticleInterface";

import ArticleBlockRenderer from "../../../components/Article/Blocks/ArticleBlockRenderer";
import ArticleTableOfContents from "../../../components/Article/Shared/ArticleTableOfContents";
import EngineeringCaseStudyHeader from "../../../components/Article/Shared/Headers/EngineeringCaseStudyHeader/EngineeringCaseStudyHeader";
import getIcon from "../../../helperFunctions/getIcon";
import "./EngineeringCaseStudy.css";

interface EngineeringCaseStudyTemplateProps {
  article: BlogArticle;
}

interface ProjectMetric {
  icon: string;
  value: string;
  label: string;
}

const getProjectMetrics = (configuration: Record<string, unknown>): ProjectMetric[] => {
  const projectOverview = configuration.project_overview;

  if (!projectOverview || typeof projectOverview !== "object" || Array.isArray(projectOverview)) {
    return [];
  }

  const metrics = (projectOverview as Record<string, unknown>).metrics;

  if (!Array.isArray(metrics)) {
    return [];
  }

  return metrics
    .filter(
      (metric): metric is ProjectMetric =>
        typeof metric === "object" &&
        metric !== null &&
        !Array.isArray(metric) &&
        typeof metric.icon === "string" &&
        "value" in metric &&
        "label" in metric &&
        (typeof metric.value === "string" || typeof metric.value === "number") &&
        typeof metric.label === "string"
    )
    .map((metric) => ({
      icon: metric.icon as string,
      value: String(metric.value),
      label: metric.label as string,
    }));
};

const EngineeringCaseStudyTemplate = ({ article }: EngineeringCaseStudyTemplateProps) => {
  const visibleBlocks = article.blocks.filter((block) => block.is_disabled !== true);

  const headings = visibleBlocks
    .filter((block) => block.block_type === "heading" && block.title.trim())
    .map((block) => ({
      id: `section-${block.id}`,
      title: block.title.trim(),
      level: 2,
    }));

  const wordCount = visibleBlocks
    .filter((block) => block.block_type !== "code" && block.block_type !== "terminal")
    .map((block) => block.content)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const codeExampleCount = visibleBlocks.filter((block) => block.block_type === "code").length;

  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const metrics = getProjectMetrics(article.presentation.configuration);

  return (
    <main className="engineering-case-study">
      <EngineeringCaseStudyHeader
        article={article}
        readingTime={readingTime}
        wordCount={wordCount}
        codeExampleCount={codeExampleCount}
      />
      <div>
        <div className="project-overview">
          {metrics.length > 0 && (
            <section
              className="engineering-case-study-overview-panel"
              aria-label="Project overview"
            >
              <h2>Project Overview</h2>

              <div className="engineering-case-study-metrics">
                {metrics.map((metric, index) => (
                  <div key={`${metric.label}-${index}`} className="engineering-case-study-metric">
                    <div className="engineering-case-study-metric-heading">
                      <span className="engineering-case-study-metric-icon">
                        {getIcon(metric.icon)}
                      </span>

                      <strong>{metric.value}</strong>
                    </div>

                    <span className="engineering-case-study-metric-label">{metric.label}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* <ArticleCategories categories={article.category} /> */}
        </div>

        <div className="engineering-case-study-reading-layout">
          <aside className="article-toc-sidebar">
            <ArticleTableOfContents headings={headings} />
          </aside>

          <article className="engineering-case-study-body">
            <ArticleBlockRenderer blocks={visibleBlocks} />
          </article>
        </div>
      </div>
    </main>
  );
};

export default EngineeringCaseStudyTemplate;
