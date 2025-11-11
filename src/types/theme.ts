import { layout } from '../layout';
import { componentGenerators } from '../components';

import type { Colors } from '../types';
import type { NavigationColors, Variant } from './config';
import type { Gutters } from './gutters';
import type { Fonts } from './fonts';
import type { Backgrounds } from './backgrounds';
import type { Borders } from './borders';

export type Theme = {
	colors: Colors;
	variant: Variant;
	layout: typeof layout;
	gutters: Gutters;
	fonts: Fonts;
	backgrounds: Backgrounds;
	borders: Borders;
	navigationTheme: NavigationTheme;
	components: ReturnType<typeof componentGenerators>;
};

export type ComponentTheme = Omit<Theme, 'components' | 'navigationTheme'>;

export interface NavigationTheme {
	dark: boolean;
	colors: NavigationColors;
}

