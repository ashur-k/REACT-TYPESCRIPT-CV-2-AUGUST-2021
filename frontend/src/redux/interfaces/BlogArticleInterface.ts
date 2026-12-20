import type { BlogBlockConfiguration } from "../../components/Article/Blocks/ArticleGallery/Interfaces";

export interface BlogPresentation {
  id: number;
  template:
    | "technical_article"
    | "engineering_deep_dive"
    | "step_by_step_tutorial"
    | "engineering_case_study"
    | "developer_notes";
  configuration: Record<string, unknown>;
}

export interface BlogBlock {
  id: number;
  block_type:
    | "heading"
    | "paragraph"
    | "image"
    | "code"
    | "terminal"
    | "quote"
    | "callout"
    | "table"
    | "divider"
    | "reading_links"
    | "diagram"
    | "design"
    | "gallery";

  position: number;
  title: string;
  content: string;
  image: string | null;
  configuration: BlogBlockConfiguration;
  is_disabled?: boolean;
  images: BlogBlockImage[];
}

export interface BlogArticle {
  id: number;
  slug: string;
  article_title: string;
  article_overview: string;
  banner_image_path: string;
  is_banner_image_visible: boolean;
  published_at: string | null;
  category: string[];
  requirements: string[];
  presentation: BlogPresentation;
  blocks: BlogBlock[];
}

export interface BlogBlockImage {
  id: number;
  image: string;
  alt_text: string;
  caption: string;
  icon: string;
  position: number;
}
