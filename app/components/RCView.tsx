import React from "react"
import { Pressable, View, ViewStyle } from "react-native"

export type RCViewProps = {
	onPress?: () => void
	children?: React.ReactNode
	style: ViewStyle
}

const RCView = ({ onPress, children, style }: RCViewProps) => {
	const Container = onPress ? Pressable : View
	return (
		<Container onPress={ onPress } style={ style }>{ children }</Container>
	)
}
export default RCView
