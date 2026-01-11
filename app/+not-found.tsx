import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function NotFound() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-50 px-6">
      <Text className="text-6xl mb-4">404</Text>
      <Text className="text-xl text-gray-700 mb-8">Page Not Found</Text>
      <Link href="/" className="text-blue-500 underline">
        Go Home
      </Link>
    </View>
  );
}
