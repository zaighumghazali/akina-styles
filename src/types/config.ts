import { config } from '../config';
import { generateConfig } from '../theme';

import type { AllPartial } from './common';
import { NavigationTheme } from './theme';

export type Variant = keyof typeof config.variants | 'default';

export type ThemeState = {
	variant: Variant;
};

export type FulfilledThemeConfiguration = {
	readonly colors: Record<string, string>;
	fonts: {
		sizes: readonly number[];
		readonly colors: Record<string, string>;
	};
	gutters: readonly number[];
	readonly backgrounds: Record<string, string>;
	borders: {
		widths: readonly number[];
		radius: readonly number[];
		readonly colors: Record<string, string>;
	};
	readonly navigationColors: NavigationTheme['colors'];
};

export type VariantThemeConfiguration = {
	readonly colors: FulfilledThemeConfiguration['colors'];
	fonts: {
		readonly colors: FulfilledThemeConfiguration['fonts']['colors'];
	};
	readonly backgrounds: FulfilledThemeConfiguration['backgrounds'];
	borders: {
		readonly colors: FulfilledThemeConfiguration['borders']['colors'];
	};
	readonly navigationColors: Partial<NavigationTheme['colors']>;
};

export type ThemeConfiguration = FulfilledThemeConfiguration & {
	variants: {
		[key: PropertyKey]: AllPartial<VariantThemeConfiguration>;
	};
};

export type UnionConfiguration = ReturnType<typeof generateConfig>;
export interface NavigationColors {
	primary: string;
	background: string;
	card: string;
	text: string;
	border: string;
	notification: string;
}

