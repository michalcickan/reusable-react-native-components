import React from 'react';
import Svg, { Path } from 'react-native-svg';

const CheckmarkIcon = () => (
	<Svg width="12" height="9" viewBox="0 0 12 9" fill="none">
		<Path
			d="M11 1L4.125 8L1 4.81818"
			stroke="white"
			strokeWidth={ 2 }
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</Svg>
);

export default CheckmarkIcon;
