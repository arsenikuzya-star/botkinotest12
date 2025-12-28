
export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT'
}

export type Quality = '480p' | '720p' | '1080p' | '4K';

export interface VideoSource {
  quality: Quality;
  voiceover: string;
  fileUrl: string;
}

export interface Episode {
  number: number;
  title: string;
  sources: VideoSource[];
}

export interface Season {
  number: number;
  episodes: Episode[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CustomAd {
  title: string;
  imageUrl: string;
  redirectUrl: string;
  isActive: boolean;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  genres: string[];
  year: number;
  baseRating: number;
  reviews: Review[];
  isSeries: boolean;
  // Для фильмов
  sources?: VideoSource[];
  // Для сериалов
  seasons?: Season[];
}
