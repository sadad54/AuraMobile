import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { UserProvider } from './src/context/UserContext';
import { Colors } from './constants/theme';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import { Asset } from 'expo-asset';


SplashScreen.preventAutoHideAsync();


export default function App() {
const [isReady, setIsReady] = useState(false);


useEffect(() => {
async function prepare() {
try {
// Preload fonts (if they exist - will use system fonts as fallback)
// Note: Uncomment when font files are added to assets/fonts/
// await Font.loadAsync({
//   'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
//   'Inter-Medium': require('../assets/fonts/Inter-Medium.ttf'),
//   'Inter-SemiBold': require('../assets/fonts/Inter-SemiBold.ttf'),
// });

// Preload images (only existing assets)
const images = [
require('../assets/splash-icon.png'),
require('../assets/icon.png')
];
const cacheImages = images.map(img => Asset.fromModule(img).downloadAsync());
await Promise.all(cacheImages);
} catch (e) {
console.warn('Error loading assets', e);
} finally {
setIsReady(true);
}
}
prepare();
}, []);


const onLayoutRootView = useCallback(async () => {
if (isReady) {
await SplashScreen.hideAsync();
}
}, [isReady]);


if (!isReady) return null;


return (
<UserProvider>
<NavigationContainer onReady={onLayoutRootView}>
<SafeAreaView style={styles.container}>
<StatusBar barStyle={Platform.OS === 'ios' ? 'dark-content' : 'dark-content'} backgroundColor={Colors.background} />
<AppNavigator />
</SafeAreaView>
</NavigationContainer>
</UserProvider>
);
}


const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: Colors.background }
});