export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface PresetQuestion {
  num: number;
  label: string;
  question: string;
  category: string;
  iconName: string;
  description: string;
}

export interface BookmarkedGuide {
  id: string;
  topic: string;
  question: string;
  content: string;
  savedAt: string;
  category?: string;
}

export interface WhitelistSource {
  name: string;
  url: string;
  phone?: string;
  description: string;
}
