import { Stack } from "expo-router";
import RCThemeProvider from "@/app/theme"

export default function RootLayout() {
	return (
		<RCThemeProvider>
			<Stack>
				<Stack.Screen name="index" options={ { title: "Components" } } />
			</Stack>
		</RCThemeProvider>
	)
}
