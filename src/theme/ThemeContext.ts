import { Theme, Variant } from '../types'
import {createContext} from 'react'
type Context = Theme & {
	changeVariant: (variant: Variant) => void;
};

export const ThemeContext = createContext<Context | undefined>(undefined);
