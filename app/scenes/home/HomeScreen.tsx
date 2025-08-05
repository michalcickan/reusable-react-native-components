import React, { useEffect } from "react"
import RCRichCheckBox from "@/app/components/RCRichCheckBox"
import RCStackView from "@/app/components/RCStackView"
import ScreenContainer from "@/app/components/ScreenContainer"
import useHomeViewModel from "@/app/scenes/home/useHomeViewModel"

const HomeScreen = () => {
	const viewModel = useHomeViewModel()
	
	useEffect(() => {
		viewModel.doSomethingOnStart()
	}, [])
	return (
		<ScreenContainer>
			<RCStackView vertical={ true } spacing={ 40 }>
				<RCRichCheckBox { ...viewModel.required } />
				<RCRichCheckBox
					title={ "Optional field" }
					checkBox={ {
						checked: false,
					} }
					onChange={ () => {
					} } />
				<RCRichCheckBox
					checkBox={ {
						checked: false,
						label: "Unchecked"
					} }
					onChange={ (value) => {
					} } />
				<RCRichCheckBox
					checkBox={ {
						checked: false,
						label: "Disabled",
						disabled: true
					} }
					onChange={ () => {
					} } />
			</RCStackView>
		</ScreenContainer>
	)
}

export default HomeScreen
