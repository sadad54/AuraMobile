import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Colors, Typography } from '../constants/theme';
import MoodCard from '../components/MoodCard';
import HabitTracker from '../components/HabitTracker';


export default function HomeScreen({ navigation }: any) {
return (
<ScrollView contentContainerStyle={styles.container}>
<Text style={styles.heading}>Good Evening</Text>
<MoodCard onPress={() => navigation.navigate('MoodCheck')} />


<View style={styles.row}>
<TouchableOpacity style={styles.smallCard} onPress={() => navigation.navigate('Breathing')}>
<Text style={styles.cardTitle}>Quick Breath</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.smallCard} onPress={() => navigation.navigate('SleepCoach')}>
<Text style={styles.cardTitle}>Sleep Coach</Text>
</TouchableOpacity>
</View>


<HabitTracker />
</ScrollView>
);
}


const styles = StyleSheet.create({
container: { padding: 20, backgroundColor: Colors.background },
heading: { fontSize: Typography.h2, fontWeight: '700', color: Colors.text, marginBottom: 12 },
row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
smallCard: { flex: 1, backgroundColor: Colors.card, padding: 16, marginHorizontal: 6, borderRadius: 12, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 4 },
cardTitle: { color: Colors.text, fontWeight: '600' }
});