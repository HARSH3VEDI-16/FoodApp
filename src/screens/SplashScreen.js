import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function SplashScreen({ navigation }) {
  useEffect(() => { setTimeout(() => navigation.replace('Login'), 2000); }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>FOODIE</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF5252', justifyContent: 'center', alignItems: 'center' },
  logo: { fontSize: 40, fontWeight: 'bold', color: 'white' }
});