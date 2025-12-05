import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { Colors, Typography } from '../constants/theme';
import { useUser } from '../context/UserContext';


export default function JournalScreen() {
const [text, setText] = useState('');
const { moodHistory } = useUser() || { moodHistory: [] as any[] };


const submit = () => {
// minimal: push into moodHistory (client-only for now)
};


return (
<View style={styles.wrap}>
<Text style={styles.title}>Journal</Text>
<TextInput style={styles.input} placeholder="Write about your day..." multiline value={text} onChangeText={setText} />
<TouchableOpacity style={styles.button}><Text style={{color:'#fff'}}>Save</Text></TouchableOpacity>


<FlatList data={moodHistory} keyExtractor={(i) => i.at} renderItem={({item})=> (
<View style={styles.entry}><Text>{item.at.split('T')[0]} — Mood {item.mood}</Text></View>
)} />
</View>
);
}


const styles = StyleSheet.create({
wrap: { flex: 1, padding: 20, backgroundColor: Colors.background },
title: { fontSize: Typography.h2, fontWeight: '700', marginBottom: 12, color: Colors.text },
input: { minHeight: 120, backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 12 },
button: { backgroundColor: Colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
entry: { padding: 12, backgroundColor: Colors.card, borderRadius: 10, marginVertical: 6 }
});