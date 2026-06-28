import type { Config } from '@inkeep/open-knowledge-core';
import { useEffect } from 'react';

type AppearanceConfig = NonNullable<Config['appearance']>;
type TypographyConfig = NonNullable<AppearanceConfig['typography']>;
type FontFamily = TypographyConfig['fontFamily'];
type FontSize = TypographyConfig['fontSize'];

const FONT_FAMILIES: readonly FontFamily[] = ['sans', 'serif', 'mono'];
const FONT_SIZES: readonly FontSize[] = ['small', 'medium', 'large', 'extra-large'];

function normalizeFontFamily(value: unknown): FontFamily {
  return FONT_FAMILIES.includes(value as FontFamily) ? (value as FontFamily) : 'sans';
}

function normalizeFontSize(value: unknown): FontSize {
  return FONT_SIZES.includes(value as FontSize) ? (value as FontSize) : 'medium';
}

export function useApplyConfigTypography(
  typography: AppearanceConfig['typography'] | undefined,
): void {
  const fontFamily = normalizeFontFamily(typography?.fontFamily);
  const fontSize = normalizeFontSize(typography?.fontSize);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.dataset.okTypographyFontFamily = fontFamily;
    root.dataset.okTypographyFontSize = fontSize;
    return () => {
      delete root.dataset.okTypographyFontFamily;
      delete root.dataset.okTypographyFontSize;
    };
  }, [fontFamily, fontSize]);
}
