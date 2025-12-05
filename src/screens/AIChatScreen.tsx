import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../constants/theme';


export default function AIChatScreen({ route }: any) {
const [messages, setMessages] = useState<any[]>([{ id: '1', from: 'system', text: `Quick reset for mood ${route.params?.mood ?? ''}` }]);
const [text, setText] = useState('');


const send = () => {
if (!text) return;
setMessages(prev => [...prev, { id: String(Math.random()), from: 'user', text }]);
setText('');
// TODO: call server proxy to get AI reply and push to messages
};


return (
<View style={styles.wrap}>
<FlatList data={messages} keyExtractor={m=>m.id} renderItem={({item}) => (
<View style={[styles.bubble, item.from==='user'?styles.userBubble:styles.aiBubble]}>
<Text style={styles.msgText}>{item.text}</Text>
</View>
)} contentContainerStyle={{ padding: 20 }} />


<View style={styles.inputRow}>
<TextInput value={text} onChangeText={setText} placeholder="Write a message" style={styles.input} />
<TouchableOpacity style={styles.sendBtn} onPress={send}><Text style={{color:'#fff'}}>Send</Text></TouchableOpacity>
</View>
</View>
);
}


const styles = StyleSheet.create({
wrap: { flex: 1, backgroundColor: Colors.background },
bubble: { padding: 12, borderRadius: 12, marginBottom: 8, maxWidth: '80%' },
userBubble: { backgroundColor: Colors.primary, alignSelf: 'flex-end', marginRight: 12 },
aiBubble: { backgroundColor: Colors.card, alignSelf: 'flex-start', marginLeft: 12 },
msgText: { color: Colors.text },
inputRow: { flexDirection: 'row', padding: 12, borderTopWidth: 1, borderTopColor: '#ECECEC', backgroundColor: Colors.card, alignItems: 'center' },
input: { flex: 1, padding: 12, backgroundColor: '#fff', borderRadius: 8, marginRight: 8 },
sendBtn: { backgroundColor: Colors.primary, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8 }
});