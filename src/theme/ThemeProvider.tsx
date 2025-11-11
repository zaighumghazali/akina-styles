// src/theme/ThemeProvider.tsx
import React, { useState, useMemo, useCallback } from 'react';
import { ThemeContext } from './ThemeContext';
import { config } from '../config/_config';
import generateConfig from './generateConfig';
import { generateGutters } from '../generators/gutters';
import { generateFontSizes, generateFontColors, staticFontStyles, lineHeight, fontFamily, fontsWeightFamily, fontSizes } from '../generators/fonts';
import { generateBackgrounds } from '../generators/backgrounds';
import { generateBorderColors, generateBorderRadius, generateBorderWidths } from '../generators/borders';
import layout from '../layout/layout';
import { componentGenerators } from '../components';
import type { Theme } from '../types/theme';
import type { Variant } from '../types/config';

interface ThemeProviderProps {
  children: React.ReactNode;
  initialVariant?: Variant;
}

export default function ThemeProvider({ children, initialVariant = 'default' }: ThemeProviderProps) {
  const [variant, setVariant] = useState<Variant>(initialVariant);

  const theme = useMemo<Theme>(() => {
    const variantConfig = variant !== 'default' ? variant : undefined;
    const unifiedConfig = generateConfig(variant);

    const gutters = generateGutters();
    const fontColors = generateFontColors(unifiedConfig);
    const fontSizesGenerated = generateFontSizes();
    const backgrounds = generateBackgrounds(unifiedConfig);
    const borderColors = generateBorderColors(unifiedConfig);
    const borderRadius = generateBorderRadius();
    const borderWidths = generateBorderWidths();

    const fonts = {
      ...fontSizesGenerated,
      ...fontColors,
      ...staticFontStyles,
      ...lineHeight,
      ...fontFamily,
      ...fontsWeightFamily,
      ...fontSizes,
    };

    const borders = {
      ...borderColors,
      ...borderRadius,
      ...borderWidths,
    };

    const componentTheme = {
      colors: unifiedConfig.colors,
      variant,
      layout,
      gutters,
      fonts,
      backgrounds,
      borders,
    };

    const components = componentGenerators(componentTheme);

    return {
      ...componentTheme,
      components,
      navigationTheme: {
        dark: variant === 'dark',
        colors: unifiedConfig.navigationColors,
      },
    };
  }, [variant]);

  const changeVariant = useCallback((newVariant: Variant) => {
    setVariant(newVariant);
  }, []);

  const contextValue = useMemo(() => ({
    ...theme,
    changeVariant,
  }), [theme, changeVariant]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}