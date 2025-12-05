import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../constants/theme';


export default function MoodCard({ onPress }: any) {
return (
<TouchableOpacity style={styles.card} onPress={onPress}>
<Text style={styles.question}>How are you feeling right now?</Text>
<Text style={styles.hint}>Tap to record today’s mood and get a quick reset</Text>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
card: { backgroundColor: Colors.card, borderRadius: 16, padding: 18, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 6 },
question: { fontSize: Typography.body, fontWeight: '700', color: Colors.text },
hint: { fontSize: Typography.small, color: Colors.muted, marginTop: 8 }
});