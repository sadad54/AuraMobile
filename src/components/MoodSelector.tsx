import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography, Colors } from '../constants/theme';


export default function MoodSelector({ value, onChange }: any) {
const items = [1,2,3,4,5,6,7,8,9,10];
return (
<View style={styles.row}>
{items.map(i => (
<TouchableOpacity key={i} style={[styles.pill, value === i && styles.pillActive]} onPress={() => onChange(i)}>
<Text style={[styles.pillText, value === i && styles.pillTextActive]}>{i}</Text>
</TouchableOpacity>
))}
</View>
);
}


const styles = StyleSheet.create({
row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 18 },
pill: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', margin: 6, backgroundColor: '#F3F4F6' },
pillActive: { backgroundColor: Colors.primary },
pillText: { fontSize: 14, color: Colors.text },
pillTextActive: { color: '#fff', fontWeight: '700' }
});