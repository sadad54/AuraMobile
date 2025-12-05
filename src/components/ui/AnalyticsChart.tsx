import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Rect, G, Line } from 'react-native-svg';
import { Colors, Typography } from '../../constants/theme';


export default function AnalyticsChart({ data = [3,5,4,6,8,7], height = 120 }: any) {
// normalize data
const max = Math.max(...data);
const min = Math.min(...data);
const w = 300;
const h = height;
const step = w / (data.length - 1);


const points = data.map((d: number, i: number) => {
const x = i * step;
const y = h - ((d - min) / (max - min || 1)) * h;
return `${x},${y}`;
}).join(' ');


// path for smooth effect - simple polyline
const path = `M ${points.split(' ').join(' L ')}`;


return (
<View style={styles.wrap}>
<Svg width={w} height={h}>
<Rect x="0" y="0" width={w} height={h} rx="12" fill="transparent" />
<G>
<Path d={path} fill="none" stroke={Colors.primary} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
</G>
</Svg>
</View>
);
}


const styles = StyleSheet.create({
wrap: { padding: 8 }
});