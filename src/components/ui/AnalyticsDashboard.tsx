import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnalyticsChart from './AnalyticsChart';
import GlassCard from '../../components/ui/GlassCard';
import { Colors, Typography } from '../../constants/theme';


export default function AnalyticsDashboard() {
const sample = [2,4,5,3,6,7,8,6];
return (
<View style={styles.wrap}>
<Text style={styles.title}>Mood Trends</Text>
<GlassCard>
<AnalyticsChart data={sample} />
</GlassCard>


<GlassCard title="This week">
<Text style={{color:Colors.text}}>Average mood: 6.1</Text>
</GlassCard>
</View>
);
}


const styles = StyleSheet.create({
wrap: { padding: 20 },
title: { fontSize: Typography.h2, fontWeight: '700', color: Colors.text, marginBottom: 12 }
});