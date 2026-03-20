import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { MapPin, Search, Star, Clock } from 'lucide-react-native';

const CATEGORIES = [
  { id: '1', name: 'Pizza', img: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png' },
  { id: '2', name: 'Burger', img: 'https://cdn-icons-png.flaticon.com/512/706/706918.png' },
  { id: '3', name: 'Sushi', img: 'https://cdn-icons-png.flaticon.com/512/2252/2252438.png' },
];

const RESTAURANTS = [
  { id: '1', name: 'Italiano Pizza', rating: 4.5, time: '25 min', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500', menu: [{id: 'm1', name: 'Cheese Pizza', price: 12, desc: 'Extra Cheese'}] },
  { id: '2', name: 'Burger King', rating: 4.2, time: '15 min', img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500', menu: [{id: 'm2', name: 'Classic Burger', price: 8, desc: 'Beef patty'}] },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <MapPin size={20} color="#FF5252" />
        <Text style={styles.location}>Manhattan, New York</Text>
      </View>
      <View style={styles.searchBar}>
        <Search size={20} color="#999" />
        <TextInput placeholder="Search food..." style={{marginLeft: 10}} />
      </View>
      <Text style={styles.title}>Categories</Text>
      <FlatList horizontal data={CATEGORIES} renderItem={({item}) => (
        <View style={styles.catItem}><Image source={{uri: item.img}} style={{width: 40, height: 40}} /><Text>{item.name}</Text></View>
      )} />
      <Text style={styles.title}>Popular Restaurants</Text>
      {RESTAURANTS.map(res => (
        <TouchableOpacity key={res.id} style={styles.card} onPress={() => navigation.navigate('Details', {res})}>
          <Image source={{uri: res.img}} style={styles.resImg} />
          <View style={{padding: 10}}>
            <Text style={{fontWeight: 'bold'}}>{res.name}</Text>
            <Text style={{color: '#666'}}><Star size={14} color="gold" /> {res.rating} • {res.time}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { flexDirection: 'row', marginTop: 30, alignItems: 'center' },
  location: { fontWeight: 'bold', marginLeft: 5 },
  searchBar: { flexDirection: 'row', backgroundColor: '#f3f3f3', padding: 12, borderRadius: 10, marginTop: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginVertical: 20 },
  catItem: { alignItems: 'center', marginRight: 25 },
  card: { marginBottom: 20, borderRadius: 10, backgroundColor: '#fff', elevation: 3 },
  resImg: { width: '100%', height: 150, borderTopLeftRadius: 10, borderTopRightRadius: 10 }
});