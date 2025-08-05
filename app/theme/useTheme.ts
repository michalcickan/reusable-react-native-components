// useTheme.tsx
import { useContext } from 'react'
import RCThemeContext, { RCThemeContextType } from "./RCThemeContext"

const useTheme = (): RCThemeContextType => {
	const context = useContext(RCThemeContext)
	if (!context) throw new Error('useTheme must be used within a ThemeProvider')
	return context
}

export default useTheme
