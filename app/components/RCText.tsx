import { StyleSheet, Text, TextStyle } from 'react-native'
import { useTheme } from "@/app/theme"
import { RCThemeColors } from "@/app/theme/RCTheme"

export enum RCTextType {
	smallTitle = 'smallTitle',
	description = 'description',
	helpText = 'helpText',
	disabledTitle = "disabledTitle",
}

interface RCTextProps {
	type: RCTextType
	text: string
}

const RCText = ({ type, text }: RCTextProps) => {
	const { theme } = useTheme()
	const styles = makeStyles(theme.colors)[type]
	
	return (
		<Text
			style={ [
				{ fontFamily: 'Nunito-Sans', color: theme.colors.text, },
				styles,
			] }>
			{ text }
		</Text>
	)
}

export default RCText

const makeStyles = (colors: RCThemeColors) => StyleSheet.create<Record<RCTextType, TextStyle>>({
	smallTitle: {
		fontSize: 14,
		fontWeight: '700',
	},
	helpText: {
		fontSize: 14,
		color: colors.secondaryText,
	},
	description: {
		fontSize: 16,
	},
	disabledTitle: {
		fontSize: 16,
		color: colors.secondaryText
	}
})
