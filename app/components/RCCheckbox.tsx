import { StyleSheet, View } from "react-native"
import RCText, { RCTextType } from "@/app/components/RCText"
import RCStackView from "@/app/components/RCStackView"
import React from "react"
import RCTheme, { RCThemeColors } from "@/app/theme/RCTheme"
import { useTheme } from "@/app/theme"
import CheckmarkIcon from "@/app/svg/CheckmarkIcon"

export interface RCCheckboxProps {
	label?: string
	checked: boolean
	disabled?: boolean
}

const RCCheckbox = ({ label, checked, disabled = false }: RCCheckboxProps) => {
	const { theme } = useTheme()
	const styles = makeStyles(theme, disabled, checked)
	
	return (
		<RCStackView vertical={ false }>
			<View style={ styles.checkbox }>
				{ checked && <CheckmarkIcon /> }
			</View>
			{ label && <RCText type={ disabled ? RCTextType.disabledTitle : RCTextType.description } text={ label } /> }
		</RCStackView>
	)
}

export default RCCheckbox
const makeStyles = (theme: RCTheme, disabled: boolean, checked: boolean) => StyleSheet.create({
	checkbox: {
		height: 24,
		width: 24,
		borderRadius: checked ? 2 : 3,
		borderWidth: 1,
		borderColor: checked ? theme.colors.border : theme.colors.borderSecondary,
		backgroundColor: getBackgroundColor(disabled, theme.colors, checked),
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 8,
	},
	checkmark: {
		color: checked ? theme.colors.background : "transparent",
		fontSize: 15,
		fontWeight: 'bold',
	},
})

const getBackgroundColor = (disabled: boolean, colors: RCThemeColors, checked: boolean) => {
	if (disabled) return colors.borderSecondary
	return checked ? colors.positive : "transparent"
}
