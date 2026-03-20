import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';
export default function DetailsScreen({ route }) {
  const { res } = route.params;
  const { addToCart } = useContext(CartContext);
  return (
    <View style={styles.container}>
      <Image source={{uri: res.img}} style={{width: '100%', height: 250}} />
      <View style={{padding: 20}}>
        <Text style={styles.name}>{res.name}</Text>
        {res.menu.map(item => (
          <View key={item.id} style={styles.menuItem}>
            <View>
              <Text style={{fontWeight: 'bold'}}>{item.name}</Text>
              <Text>$ {item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => addToCart(item)} style={styles.addBtn}><Text style={{color: '#FF5252'}}>ADD</Text></TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  addBtn: { borderWidth: 1, borderColor: '#FF5252', padding: 5, paddingHorizontal: 15, borderRadius: 5 }
});