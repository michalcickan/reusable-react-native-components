import React from "react"
import { StyleSheet, View } from "react-native"
import RCView from "@/app/components/RCView"

export type StackViewProps = {
	vertical: boolean
	spacing?: number
	children: React.ReactNode
	onPress?: () => void
}

const RCStackView = ({ vertical, children, spacing = 10, onPress }: StackViewProps) => {
	const childrenArray = React.Children.toArray(children)
	const spacedChildren = childrenArray.map((child, index) => {
		const isLast = index === childrenArray.length - 1
		const spacingStyle = vertical
			? { marginBottom: isLast ? 0 : spacing }
			: { marginRight: isLast ? 0 : spacing }
		
		return <View
			key={ index }
			style={ spacingStyle }>
			{ child }
		</View>
	})
	
	return (
		<RCView
			onPress={ onPress }
			style={ vertical ? styles.vertical : styles.horizontal }>
			{ spacedChildren }
		</RCView>
	)
}

export default RCStackView

const styles = StyleSheet.create({
	vertical: {
		flexDirection: 'column',
	},
	horizontal: {
		flexDirection: 'row',
		alignItems: "center"
	},
})
