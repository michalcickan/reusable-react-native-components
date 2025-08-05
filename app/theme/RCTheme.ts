import { DefaultTheme } from "@react-navigation/native"

type ReactNavigationColors = {
	primary: string
	background: string
	card: string
	text: string
	border: string
	borderSecondary: string
	notification: string
}

type RCExtendedThemeColors = {
	positive: string
	disabled: string
	negative: string
	secondaryText: string
}

export type RCThemeColors = ReactNavigationColors & RCExtendedThemeColors

interface RCTheme extends ReactNavigation.Theme {
	colors: ReactNavigationColors & RCThemeColors
}

export default RCTheme

export const RCDefaultColors: RCThemeColors = {
	...DefaultTheme.colors,
	background: 'rgb(255,255,255)',
	positive: 'rgb(7, 196, 193)',
	disabled: 'rgba(255,0,0, 0.5)',
	negative: 'rgb(255,0,0)',
	text: 'rgb(71, 71, 71)',
	secondaryText: 'rgb(178, 178, 178)',
	borderSecondary: 'rgb(233, 233, 233)'
}
