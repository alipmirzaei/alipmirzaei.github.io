import { RepoIconType } from '../types';

export const FOCUS_COLOR_MAP: Record<string, string> = {
  'Computer Vision': '#3fb950',
  'NLP & LLMs': '#a371f7',
  'RAG & Agentic AI': '#f78166',
  'Time-Series': '#58a6ff',
  'AI Copilot': '#f78166',
  'Game AI & Search': '#d29922',
  'Data Science & ML': '#79c0ff',
  'Software & Tools': '#8b949e',
};

const FALLBACK_COLORS = ['#58a6ff', '#3fb950', '#a371f7', '#f78166', '#d29922', '#79c0ff'];

export function getFocusColor(focus: string): string {
  if (FOCUS_COLOR_MAP[focus]) {
    return FOCUS_COLOR_MAP[focus];
  }
  let hash = 0;
  for (let i = 0; i < focus.length; i++) {
    hash = (hash * 31 + focus.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_COLORS[hash % FALLBACK_COLORS.length];
}

export function normalizeIconType(iconType: string | undefined): RepoIconType {
  switch (iconType) {
    case 'vision':
    case 'nlp':
    case 'timeseries':
    case 'weather':
    case 'copilot':
    case 'gameai':
    case 'rag':
    case 'code':
      return iconType;
    default:
      return 'code';
  }
}
