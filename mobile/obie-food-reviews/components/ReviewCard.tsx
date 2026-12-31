import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';      


/**
 * Displays a user's review for a menu item.
 * Shows user name, dining hall, rating, menu item details, and optional description.
 * Optionally displays a delete button when onDelete is provided.
 */
type ReviewCardProps = {
    displayName: string;
    diningHall: string;
    menuItemName: string;
    meal: string;
    rating: number;
    description: string | null;
    servedDate: string;
    onDelete?: () => void;
}

/**
 * Formats a date string into a readable format (e.g., "Feb 6, 2026").
 */
function formatDate(dateStr: string): string {
    // "YYYY-MM-DD" would be parsed as UTC midnight and shown a day early west of UTC,
    // so build the date in local time instead.
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    const date = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ReviewCard({
    displayName,
    diningHall,
    menuItemName,
    meal,
    rating,
    description,
    servedDate,
    onDelete
}: ReviewCardProps) {
    return (
        <View className="bg-white p-4 mb-4" style={{ borderRadius: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 }}>
            <View className="flex-row justify-between items-center mb-3">
                <View className="flex-1">
                    <Text style={{ fontSize: 18 }}>
                        <Text className="font-bold">{displayName}</Text> rated <Text className="font-bold">{diningHall}</Text>
                    </Text>
                </View>
                <View className="flex-row items-center ml-2">
                    <View className="flex-row items-center bg-yellow-50 px-3 py-1 rounded-full">
                        <Ionicons name="star" size={16} color="#FCD34D" />
                        <Text style={{ fontWeight: 'bold', fontSize: 18 }}>{rating}</Text>
                    </View>
                    {onDelete && (
                        <Pressable onPress={onDelete} className="ml-3 p-1">
                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                        </Pressable>
                    )}
                </View>
            </View>
            
            <View className="mb-4">
                <Text style={{ fontSize: 12, color: '#6B7280'}}>{menuItemName} | {meal}</Text>
                <Text style={{ fontSize: 12, color: '#6B7280'}}>Served on {formatDate(servedDate)}</Text>
            </View>
            
            <View>
                {description ? (
                    <Text style={{ fontSize: 14, color: '#000000'}}>{description}</Text>
                ) : (
                    <Text style={{ fontSize: 14, color: '#000000'}}>No description provided.</Text>
                )}
            </View>
        </View>
    )
}