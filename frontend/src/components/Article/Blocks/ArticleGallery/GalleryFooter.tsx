import type { ImageGalleryFooterProps } from "./Interfaces";
import { iconMap } from "./Icons";

const GalleryFooter = ({ items }: ImageGalleryFooterProps) => {
  return (
    <div className="how-it-works-features">
      {items.map((feature, index) => (
        <div className="feature-item" key={`${feature.title}-${index}`}>
          <div className={`feature-icon ${feature.icon_color || "purple"}`}>
            {iconMap[feature.icon]}
          </div>

          <div>
            <div className="feature-title">{feature.title}</div>
            <div className="feature-text">{feature.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalleryFooter;
