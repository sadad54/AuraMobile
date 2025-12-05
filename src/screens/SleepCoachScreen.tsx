import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../constants/theme';


export default function SleepCoachScreen() {
return (
<View style={styles.wrap}>
<Text style={styles.title}>Sleep Coach</Text>
<Text style={styles.desc}>Guided wind-downs and sleep stories to help you rest.</Text>


<TouchableOpacity style={styles.card}><Text style={{color:Colors.text}}>Start wind-down (10 min)</Text></TouchableOpacity>
<TouchableOpacity style={styles.card}><Text style={{color:Colors.text}}>Quick sleep breathing (3 min)</Text></TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
wrap: { flex: 1, padding: 20, backgroundColor: Colors.background },
title: { fontSize: Typography.h2, fontWeight: '700', color: Colors.text },
desc: { color: Colors.muted, marginBottom: 12 },
card: { backgroundColor: Colors.card, padding: 18, borderRadius: 12, marginVertical: 8 }
});