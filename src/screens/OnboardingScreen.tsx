import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../constants/theme';


export default function OnboardingScreen({ navigation }: any) {
return (
<View style={styles.wrap}>
<Image source={require('../../assets/icon.png')} style={styles.hero} resizeMode="contain" />
<Text style={styles.title}>Welcome to AURA</Text>
<Text style={styles.subtitle}>Personalized micro coaching for your daily wellbeing.</Text>
<TouchableOpacity style={styles.cta} onPress={() => navigation.replace('Home')}>
<Text style={styles.ctaText}>Get Started</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
wrap: {
flex: 1,
alignItems: 'center',
justifyContent: 'center',
padding: 24,
backgroundColor: Colors.background
},
hero: { width: 280, height: 220, marginBottom: 20 },
title: { fontSize: Typography.h1, color: Colors.text, fontWeight: '700', marginBottom: 8 },
subtitle: { fontSize: Typography.body, color: Colors.muted, textAlign: 'center', marginBottom: 24 },
cta: { backgroundColor: Colors.primary, paddingVertical: 14, paddingHorizontal: 36, borderRadius: 28 },
ctaText: { color: '#fff', fontWeight: '600', fontSize: 16 }
});