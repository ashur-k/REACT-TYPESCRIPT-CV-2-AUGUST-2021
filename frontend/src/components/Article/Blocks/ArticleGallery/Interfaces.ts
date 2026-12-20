export interface ImageGalleryFooterItem {
  icon: string;
  title: string;
  content: string;
  icon_color?: string;
}

export interface GalleryOverview {
  title?: string;
  gallery_footer?: ImageGalleryFooterItem[];
}

export interface BlogBlockConfiguration {
  gallery_overview?: GalleryOverview;
}

export interface ImageGalleryFooterProps {
  items: ImageGalleryFooterItem[];
}
