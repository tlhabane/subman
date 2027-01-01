import React from "react";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView, NativeSafeAreaViewProps } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

interface Props extends NativeSafeAreaViewProps {}

export const SafeScreenView: React.FC<Props> = ({ children }) =>     {
    return <SafeAreaView className="flex-1 bg-background p-5">{children}</SafeAreaView>;
}