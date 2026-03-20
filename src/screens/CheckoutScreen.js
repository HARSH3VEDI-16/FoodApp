import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';
export default function CheckoutScreen({ navigation }) {
  const { clearCart } = useContext(CartContext);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment</Text>
      <View style={styles.card}><Text>Cash on Delivery</Text></View>
      <TouchableOpacity style={styles.btn} onPress={() => { clearCart(); navigation.navigate('Success'); }}>
        <Text style={{color: 'white', fontWeight: 'bold'}}>PLACE ORDER</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 20, backgroundColor: '#f3f3f3', borderRadius: 10, marginBottom: 20 },
  btn: { backgroundColor: '#FF5252', padding: 18, borderRadius: 10, alignItems: 'center' }
});