import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';


export default function HabitTracker() {
return (
<View style={styles.wrap}>
<Text style={styles.title}>Habit Tracker</Text>
<View style={styles.habit}><Text>Daily Breath</Text></View>
<View style={styles.habit}><Text>Journal</Text></View>
</View>
);
}


const styles = StyleSheet.create({
wrap: { marginTop: 18 },
title: { fontWeight: '700', marginBottom: 8 },
habit: { backgroundColor: Colors.card, padding: 14, borderRadius: 12, marginBottom: 8 }
});