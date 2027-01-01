import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-black">
            <Text className="text-xl font-bold text-blue-500">
                Welcome to Nativewind!
            </Text>
            <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">
                Onboarding
            </Link>
            <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">
                Sign in
            </Link>
            <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white p-4">
                Sign up
            </Link>

            <Link href="/src/app/subscriptions/spotify" className="mt-4 rounded bg-primary text-white p-4">
                Spotify Subscription
            </Link>
            <Link href={{
                pathname: "/subscriptions/[id]",
                params: { id: "claude" }
            }} className="mt-4 rounded bg-primary text-white p-4">
                Claude Subscription
            </Link>
        </View>
    );
}