import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

/**
 * Full-width top bar for the desktop web layout: centered logo and an Add review button.
 * Replaces the feed's logo header on wide screens; navigation stays in the bottom tab bar.
 */
export default function WebTopBar() {
    const router = useRouter();

    return (
        <View className="bg-white border-b border-gray-200">
            <View className="flex-row items-center px-6 w-full self-center" style={{ height: 72, maxWidth: 1080 }}>
                {/* Equal-width sides keep the logo exactly centered */}
                <View className="flex-1" />

                <Pressable onPress={() => router.push('/feed')} accessibilityRole="link" accessibilityLabel="Obie Food Reviews home">
                    <Image
                        source={require('../assets/images/obie-food-reviews-maroon-on-white-transparent.png')}
                        style={{ width: 150, height: 50 }}
                        resizeMode="contain"
                    />
                </Pressable>

                <View className="flex-1 items-end">
                    <Pressable
                        onPress={() => router.push('/add-review')}
                        className="flex-row items-center rounded-lg px-4 py-2 bg-[#A6192E]"
                        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
                    >
                        <Ionicons name="add" size={18} color="#fff" />
                        <Text className="text-white font-semibold ml-1">Add review</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}
