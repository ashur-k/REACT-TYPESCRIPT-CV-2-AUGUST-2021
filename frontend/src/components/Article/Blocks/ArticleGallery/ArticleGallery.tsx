import { useState } from "react";
import { ChevronLeft, ChevronRight, Lightbulb, Zap, Shield, TrendingUp } from "lucide-react";
import type { BlogBlock } from "../../../../redux/interfaces/BlogArticleInterface";
import { imageIconMap } from "./Icons";
import GalleryFooter from "./GalleryFooter";

import "./ArticleGallery.css";

interface ArticleGalleryProps {
  block: BlogBlock;
}

const ArticleGallery = ({ block }: ArticleGalleryProps) => {
  const images = [...(block.images ?? [])].sort((a, b) => a.position - b.position || a.id - b.id);

  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex];

  const previousImage = () => {
    setActiveIndex((current) => Math.max(0, current - 1));
  };

  const nextImage = () => {
    setActiveIndex((current) => Math.min(images.length - 1, current + 1));
  };

  console.log(block.configuration);

  return (
    <section
      id={`section-${block.id}`}
      className="article-gallery"
      aria-label={block.title || "Image gallery"}
    >
      {currentImage ? (
        <div className="article-gallery-card">
          {/* Image */}
          <div className="article-gallery-image-wrapper">
            <img
              className="article-gallery-image"
              src={currentImage.image}
              alt={currentImage.alt_text || currentImage.caption || block.title || "Gallery image"}
              loading="lazy"
            />
          </div>

          {/* Footer */}
          <div className="article-gallery-footer">
            <div className="article-gallery-caption">
              {imageIconMap[currentImage.icon]}
              <span>{currentImage.caption || "Image explanation"}</span>
            </div>

            <div className="article-gallery-controls">
              <button
                type="button"
                className="article-gallery-control"
                onClick={previousImage}
                disabled={activeIndex === 0}
                aria-label="Previous image"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="article-gallery-counter">
                {activeIndex + 1} / {images.length}
              </span>

              <button
                type="button"
                className="article-gallery-control"
                onClick={nextImage}
                disabled={activeIndex === images.length - 1}
                aria-label="Next image"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="article-gallery-empty">No gallery images available.</p>
      )}

      {/* ===== HOW IT WORKS SECTION (dummy for now) ===== */}
      <div className="how-it-works">
        <div className="how-it-works-label">
          <span className="how-it-works-dot"></span>
          {block.configuration?.gallery_overview?.title}
        </div>
        <h3 className="how-it-works-title">
          {block.title || "Events flow through a loosely coupled system."}
        </h3>
        <p className="how-it-works-description">
          {block.content?.trim() ||
            "Services communicate asynchronously via events, enabling scalability, fault tolerance, and independent deployments."}
        </p>

        {block.configuration?.gallery_overview?.gallery_footer?.length ? (
          <GalleryFooter items={block.configuration.gallery_overview.gallery_footer} />
        ) : null}
      </div>
    </section>
  );
};

export default ArticleGallery;
