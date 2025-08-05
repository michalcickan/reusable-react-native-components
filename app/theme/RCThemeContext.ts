// ThemeContext.js
import { createContext } from 'react';
import RCTheme from "@/app/theme/RCTheme"
import Light from "@/app/theme/Light"

export interface RCThemeContextType {
	theme: RCTheme;
	setTheme: (theme: RCTheme) => void;
}

const RCThemeContext = createContext<RCThemeContextType>({
	theme: Light,
	setTheme: () => {
	}
})

export default RCThemeContext
