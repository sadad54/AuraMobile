import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors, Typography } from '../constants/theme';

export default function BreathingScreen() {
const scale = useRef(new Animated.Value(1)).current;
const shadow = useRef(new Animated.Value(6)).current;


useEffect(() => {
const pulse = Animated.loop(
Animated.parallel([
Animated.sequence([
Animated.timing(scale, { toValue: 1.65, duration: 4200, useNativeDriver: true }),
Animated.timing(scale, { toValue: 1, duration: 4200, useNativeDriver: true })
]),
Animated.sequence([
Animated.timing(shadow, { toValue: 18, duration: 4200, useNativeDriver: false }),
Animated.timing(shadow, { toValue: 6, duration: 4200, useNativeDriver: false })
])
])
);
pulse.start();
return () => pulse.stop();
}, []);


const shadowStyle = {
shadowOffset: { width: 0, height: shadow },
shadowOpacity: 0.12,
shadowRadius: shadow
} as any;


return (
<View style={breathingStyles.wrap}>
<Text style={breathingStyles.title}>Follow the breath</Text>
<Animated.View style={[breathingStyles.circle, { transform: [{ scale }], ...shadowStyle }]} />
</View>
);
}


const breathingStyles = StyleSheet.create({
wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background },
title: { fontSize: Typography.h2, fontFamily: 'Inter-SemiBold', marginBottom: 20, color: Colors.text },
circle: { width: 160, height: 160, borderRadius: 80, backgroundColor: Colors.primary, opacity: 0.95 }
});