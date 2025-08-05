import React, { useState } from "react"
import RCThemeContext from "./RCThemeContext"
import { ColorSchemeName, useColorScheme, ViewProps } from "react-native"
import RCTheme from "./RCTheme"
import Light from "./Light"
import Dark from "./Dark"

const RCThemeProvider = ({ children }: ViewProps) => {
	const resolveTheme = (colorScheme: ColorSchemeName) => colorScheme == "light" ? Light : Dark
	
	const colorScheme = useColorScheme()
	const [theme, setTheme] = useState<RCTheme>(resolveTheme(colorScheme))
	
	return (
		<RCThemeContext.Provider value={ { theme, setTheme } }>
			{ children }
		</RCThemeContext.Provider>
	)
}

export default RCThemeProvider
