import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../constants/theme';
import MoodSelector from '../components/MoodSelector';
import { useUser } from '../context/UserContext';


export default function MoodCheckScreen({ navigation }: any) {
const [mood, setMood] = useState(5);
const { addMood } = useUser() || { addMood: (_entry: any) => {} };


const submit = () => {
const entry = { mood, at: new Date().toISOString() };
addMood(entry);
navigation.navigate('AIChat', { mood });
};


return (
<View style={styles.wrap}>
<Text style={styles.title}>How are you feeling?</Text>
<MoodSelector value={mood} onChange={setMood} />
<TouchableOpacity style={styles.button} onPress={submit}>
<Text style={styles.buttonText}>Get a quick reset</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
wrap: { flex: 1, padding: 20, backgroundColor: Colors.background, alignItems: 'center' },
title: { fontSize: Typography.h2, fontWeight: '700', color: Colors.text, marginVertical: 12 },
button: { backgroundColor: Colors.primary, paddingVertical: 14, paddingHorizontal: 22, borderRadius: 14, marginTop: 24 },
buttonText: { color: '#fff', fontWeight: '700' }
});