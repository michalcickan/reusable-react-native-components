import RCView from "@/app/components/RCView"
import RCTheme, { RCThemeColors } from "@/app/theme/RCTheme"
import { useTheme } from "@/app/theme"
import { StyleSheet } from "react-native"

export enum RCDotSizeType {
	small,
	big
}

export enum RCDotVibe {
	positive, negative
}

export interface RCDotProps {
	size: RCDotSizeType
	vibe: RCDotVibe
}

const RCDot = ({ size, vibe }: RCDotProps) => {
	const { theme } = useTheme()
	const diameter = getSize(size)
	const styles = makeStyles(diameter, vibe, theme)
	return (
		<RCView style={ styles.dot } />
	)
}

export default RCDot

const makeStyles = (diameter: number, vibe: RCDotVibe, theme: RCTheme) => StyleSheet.create({
	dot: {
		width: diameter,
		height: diameter,
		borderRadius: diameter / 2,
		backgroundColor: getColor(vibe, theme.colors),
	}
});

const getSize = (size: RCDotSizeType): number => {
	switch (size) {
		case RCDotSizeType.big:
			return 40
		case RCDotSizeType.small:
			return 4
	}
}

const getColor = (vibe: RCDotVibe, colors: RCThemeColors) => {
	switch (vibe) {
		case RCDotVibe.negative:
			return colors.positive
		case RCDotVibe.positive:
			return colors.positive
	}
}
