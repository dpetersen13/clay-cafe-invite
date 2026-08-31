export type PotteryType = 'mug' | 'bowl' | 'vase' | 'questionable';

export interface PotteryItem {
  id: PotteryType;
  name: string;
  subtitle: string;
  tag: string;
  badgeComment: string;
  personality: string;
}

export interface GlazeColor {
  id: string;
  name: string;
  colorName: string;
  hex: string;
  accentHex: string;
  description: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: string;
  tag?: string;
}
