import { View, Text } from 'react-native';
import React from 'react';
import { Link, useLocalSearchParams } from "expo-router";

const SubscriptionDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>()
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Subscription Details: {id}</Text>
      <Link href="/">Back to Subscriptions</Link>
    </View>
  );
};

export default SubscriptionDetails;