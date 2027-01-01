import { View, Text } from 'react-native';
import React from 'react';
import { Link } from "expo-router";

const SignUp = () => {
    return (
        <View className="flex-1 items-center justify-center">
            <Text>Sign up</Text>
            <Link href="/(auth)/sign-in">Login</Link>
        </View>
    );
};

export default SignUp;