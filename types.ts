export interface LinkItem {
  id: string;
  originalUrl: string;
  shortUrl?: string;
  title: string;
  description?: string;
  emoji: string;
  category: string;
  createdAt: number;
}

export interface LinkAnalysisResult {
  title: string;
  description: string;
  emoji: string;
  category: string;
}

export enum ViewMode {
  GRID = 'GRID',
  LIST = 'LIST'
}

export type Language = 'ja' | 'en' | 'zh' | 'ko';

export interface Translation {
  appTitle: string;
  appDesc: string;
  pasteLabel: string;
  execute: string;
  processing: string;
  shortUrlLabel: string;
  qrLabel: string;
  copy: string;
  copied: string;
  searchPlaceholder: string;
  readyTitle: string;
  readyDesc: string;
  aiLabel: string;
  urlLabel: string;
  qrGenLabel: string;
  deleteConfirm: string;
  categoryAll: string;
  selectLanguage: string;
  resultTitle: string;
  close: string;
}