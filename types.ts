export interface VideoContent {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: string;
  price?: number; // If 0 or undefined, it's free/teaser
  isPremium: boolean;
  views: number;
  tags: string[];
}

export interface UserState {
  isVip: boolean;
  unlockedVideos: string[];
  userName?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  HOME = 'HOME',
  VIP_AREA = 'VIP_AREA',
}