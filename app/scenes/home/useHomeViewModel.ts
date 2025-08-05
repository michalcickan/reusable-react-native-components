import { useState } from "react"
import { RCRichCheckBoxProps } from "@/app/components/RCRichCheckBox"

export interface HomeViewModelType {
	required: RCRichCheckBoxProps,
	doSomethingOnStart: () => void
	
}

const useHomeViewModel = (): HomeViewModelType => {
	const [required, setRequired] = useState<boolean>(true)
	
	const handleChangeRequired = (newValue: boolean) => {
		// some business logic
		setRequired(newValue)
	}
	
	const doSomethingOnStart = async () => {
	
	}
	
	return {
		required: {
			onChange: handleChangeRequired,
			checkBox: {
				checked: required,
				label: "Checkbox text",
			},
			title: "Required field",
			helpText: "Example help text.",
			mandatory: true,
		},
		doSomethingOnStart,
	}
}

export default useHomeViewModel
