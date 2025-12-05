import React, { useRef } from 'react';
import { TouchableWithoutFeedback, Animated, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/theme';


export default function AnimatedButton({ title, onPress, style }: any) {
const scale = useRef(new Animated.Value(1)).current;
const opacity = useRef(new Animated.Value(1)).current;


const handlePressIn = () => {
Animated.parallel([
Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 20 }),
Animated.timing(opacity, { toValue: 0.95, duration: 120, useNativeDriver: true })
]).start();
};
const handlePressOut = () => {
Animated.parallel([
Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }),
Animated.timing(opacity, { toValue: 1, duration: 120, useNativeDriver: true })
]).start();
};


return (
<TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={onPress}>
<Animated.View style={[styles.btn, style, { transform: [{ scale }], opacity }]}>
<Text style={styles.text}>{title}</Text>
</Animated.View>
</TouchableWithoutFeedback>
);
}


const styles = StyleSheet.create({
btn: { backgroundColor: Colors.primary, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center' },
text: { color: '#fff', fontWeight: '700', fontFamily: 'Inter-Medium' }
});