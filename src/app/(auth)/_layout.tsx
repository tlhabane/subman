import { Stack, Redirect } from "expo-router";
import "@/global.css";

let isSignedIn = true;

export default function RootLayout() {
    if (!isSignedIn) {
        return <Stack screenOptions={ { headerShown: false }} />;
    }
    return <Redirect href="/(tabs)"/>;
}
