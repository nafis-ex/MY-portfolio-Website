import type {AccentTone} from '../data/portfolioData';

export const TONE_STYLES: Record<
  AccentTone,
  {
    text: string;
    bgSoft: string;
    bgSolid: string;
    border: string;
    topBar: string;
    swatch: string;
  }
> = {
  cobalt: {
    text: 'text-blue-700',
    bgSoft: 'bg-blue-50',
    bgSolid: 'bg-blue-600',
    border: 'border-blue-500',
    topBar: 'bg-blue-600',
    swatch: 'bg-blue-500',
  },
  emerald: {
    text: 'text-emerald-700',
    bgSoft: 'bg-emerald-50',
    bgSolid: 'bg-emerald-600',
    border: 'border-emerald-500',
    topBar: 'bg-emerald-600',
    swatch: 'bg-emerald-500',
  },
  amber: {
    text: 'text-amber-700',
    bgSoft: 'bg-amber-50',
    bgSolid: 'bg-amber-600',
    border: 'border-amber-500',
    topBar: 'bg-amber-500',
    swatch: 'bg-amber-500',
  },
  teal: {
    text: 'text-cyan-700',
    bgSoft: 'bg-cyan-50',
    bgSolid: 'bg-cyan-600',
    border: 'border-cyan-500',
    topBar: 'bg-cyan-600',
    swatch: 'bg-cyan-500',
  },
};
