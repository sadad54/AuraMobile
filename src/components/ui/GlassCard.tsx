import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';


export default function GlassCard({ title, children }: any) {
return (
<LinearGradient
colors={[ 'rgba(255,255,255,0.6)', 'rgba(255,255,255,0.3)' ]}
style={styles.gradient}
>
<View style={styles.card}>
{title ? <Text style={styles.title}>{title}</Text> : null}
{children}
</View>
</LinearGradient>
);
}
const styles = StyleSheet.create({
gradient: {
borderRadius: 16,
padding: 1,
marginVertical: 8
},
card: {
backgroundColor: 'rgba(255,255,255,0.5)',
borderRadius: 16,
padding: 16,
shadowColor: '#000',
shadowOpacity: 0.06,
shadowOffset: { width: 0, height: 6 },
shadowRadius: 12,
elevation: 6
},
title: { fontSize: Typography.body, fontWeight: '700', color: Colors.text, marginBottom: 8 }
});