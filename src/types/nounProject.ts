// src/types/nounProject.ts
// Interfaces TypeScript pour l'intégration The Noun Project Icon API v2

export interface NounCreator {
  name: string;
  permalink?: string;
  username?: string;
}

export interface NounTag {
  slug?: string;
  tag?: string;
}

export interface NounIconItem {
  id: string;
  term: string;
  attribution: string;
  license_description?: string;
  permalink?: string;
  thumbnail_url: string;
  creator?: NounCreator;
  tags?: (string | NounTag)[];
}

export interface NounSearchResponse {
  query: string;
  total: number;
  count: number;
  icons: NounIconItem[];
  cached?: boolean;
}

export interface NounIconDetailResponse {
  icon: NounIconItem;
  cached?: boolean;
  attributionHtml?: string;
}

export interface NounIconProps {
  iconId?: string;
  name?: string;
  thumbnailUrl?: string;
  size?: number | string;
  color?: string;
  className?: string;
  showAttribution?: boolean;
  attribution?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}
