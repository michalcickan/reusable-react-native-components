import React from "react"
import RCView from "@/app/components/RCView"
import { useTheme } from "@/app/theme"
import { SafeAreaView, ScrollView } from "react-native"

export interface ScreenContainerProps {
	padding?: number
	children: React.ReactNode
}

const ScreenContainer = ({ padding = 24, children }: ScreenContainerProps) => {
	const { theme } = useTheme()
	return (
		<RCView style={ {
			"padding": padding,
			backgroundColor: theme.colors.background,
			height: "100%",
			width: "100%"
		} }>
			<ScrollView>
				<SafeAreaView>{ children }</SafeAreaView>
			</ScrollView>
		</RCView>
	)
}

export default ScreenContainer
