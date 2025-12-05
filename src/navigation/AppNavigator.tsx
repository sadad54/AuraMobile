import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import MoodCheckScreen from '../screens/MoodCheckScreen';
import AIChatScreen from '../screens/AIChatScreen';
import BreathingScreen from '../screens/BreathingScreen';
import JournalScreen from '../screens/JournalScreen';
import SleepCoachScreen from '../screens/SleepCoachScreen';


const Stack = createNativeStackNavigator();


export default function AppNavigator() {
return (
<Stack.Navigator initialRouteName="Onboarding" screenOptions={{ headerShown: false }}>
<Stack.Screen name="Onboarding" component={OnboardingScreen} />
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="MoodCheck" component={MoodCheckScreen} />
<Stack.Screen name="AIChat" component={AIChatScreen} />
<Stack.Screen name="Breathing" component={BreathingScreen} />
<Stack.Screen name="Journal" component={JournalScreen} />
<Stack.Screen name="SleepCoach" component={SleepCoachScreen} />
</Stack.Navigator>
);
}