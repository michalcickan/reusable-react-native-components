// components/ReusableCheckbox.js
import React from 'react'
import RCText, { RCTextType } from "@/app/components/RCText"
import RCStackView from "@/app/components/RCStackView"
import RCDot, { RCDotSizeType, RCDotVibe } from "@/app/components/RCDot"
import RCCheckbox, { RCCheckboxProps } from "@/app/components/RCCheckbox"

export type  RCRichCheckBoxProps = {
	onChange: (newValue: boolean) => void
	title?: string
	helpText?: string
	mandatory?: boolean
	disabled?: boolean
	checkBox: RCCheckboxProps,
}
const RCRichCheckBox = ({
	onChange,
	title,
	mandatory = false,
	helpText,
	checkBox,
	disabled = false
}: RCRichCheckBoxProps) => {
	return (
		<RCStackView
			vertical={ true }
			onPress={ disabled ? undefined : () => onChange(!checkBox.checked) }
		>
			{ title && <RCStackView vertical={ false } spacing={ 6 }>
                <RCText type={ RCTextType.smallTitle } text={ title } />
				{ mandatory && <RCDot size={ RCDotSizeType.small } vibe={ RCDotVibe.positive } /> }
            </RCStackView> }
			<RCCheckbox { ...checkBox } />
			{ helpText && <RCText type={ RCTextType.helpText } text={ helpText } /> }
		</RCStackView>
	)
}

export default RCRichCheckBox
