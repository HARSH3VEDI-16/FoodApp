import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
export default function SuccessScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={{fontSize: 50}}>🎉</Text>
      <Text style={styles.title}>Order Placed!</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Home')}><Text style={{color: 'white'}}>Back to Home</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 20 },
  btn: { backgroundColor: '#000', padding: 15, borderRadius: 10, paddingHorizontal: 30 }
});