import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';
export default function CartScreen({ navigation }) {
  const { cart, total } = useContext(CartContext);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>
      <ScrollView>
        {cart.map(item => (
          <View key={item.id} style={styles.item}><Text>{item.name} x {item.qty}</Text><Text>$ {item.price * item.qty}</Text></View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Text style={{fontSize: 18, fontWeight: 'bold'}}>Total: $ {total}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Checkout')}><Text style={{color: 'white'}}>Checkout</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  item: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  footer: { borderTopWidth: 1, paddingTop: 20 },
  btn: { backgroundColor: '#FF5252', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 }
});