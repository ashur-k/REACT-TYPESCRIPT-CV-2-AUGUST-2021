import "./TechnicalArticleHeader.css";

const TechnicalArticleHeader = () => {
  return (
    <header className="technical-article-header">
      <div className="technical-article-header__container">
        <div className="technical-article-header__eyebrow">
          <span className="technical-article-header__icon">▤</span>
          <span>TECHNICAL ARTICLE</span>
        </div>

        <h1>Understanding Asynchronous Views in Django</h1>

        <p className="technical-article-header__overview">
          A technical explanation of how asynchronous request handling works, when to use it and
          what to consider during implementation.
        </p>

        <div className="technical-article-header__categories">
          <span>Python</span>
          <span>Django</span>
          <span>Asynchronous Programming</span>
        </div>

        <div className="technical-article-header__divider" />

        <div className="technical-article-header__metadata">
          <div className="technical-article-header__date">
            <span className="technical-article-header__date-icon">◷</span>
            <span>Published on 9 December 2026</span>
          </div>

          <div className="technical-article-header__reading-time">
            Technical Article <span>·</span> 8 min read
          </div>
        </div>
      </div>
    </header>
  );
};

export default TechnicalArticleHeader;
