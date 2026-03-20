const fs = require('fs');
const path = require('path');

const folders = [
  'src/navigation',
  'src/screens',
  'src/components',
  'src/context',
  'src/data',
  'src/assets'
];

const files = {
  // --- CONTEXT ---
  'src/context/CartContext.js': `
import React, { createContext, useState } from 'react';
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };
  const removeFromCart = (id) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0));
  };
  const clearCart = () => setCart([]);
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};`,

  // --- NAVIGATION ---
  'src/navigation/AppNavigator.js': `
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, ShoppingBag, User } from 'lucide-react-native';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import SuccessScreen from '../screens/SuccessScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#FF5252', headerShown: false }}>
    <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color }) => <Home color={color} /> }} />
    <Tab.Screen name="Cart" component={CartScreen} options={{ tabBarIcon: ({ color }) => <ShoppingBag color={color} /> }} />
    <Tab.Screen name="Profile" component={LoginScreen} options={{ tabBarIcon: ({ color }) => <User color={color} /> }} />
  </Tab.Navigator>
);

export const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Main" component={MainTabs} />
    <Stack.Screen name="Details" component={DetailsScreen} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} />
    <Stack.Screen name="Success" component={SuccessScreen} />
  </Stack.Navigator>
);`,

  // --- HOME SCREEN ---
  'src/screens/HomeScreen.js': `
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
});`,

  // --- SPLASH SCREEN ---
  'src/screens/SplashScreen.js': `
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
});`,

  // --- LOGIN SCREEN ---
  'src/screens/LoginScreen.js': `
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Main')}>
        <Text style={{color: 'white', fontWeight: 'bold'}}>LOGIN</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Main')}>
        <Text style={{marginTop: 20, color: '#666'}}>Skip as Guest</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  input: { backgroundColor: '#f3f3f3', padding: 15, borderRadius: 10, marginBottom: 15 },
  btn: { backgroundColor: '#FF5252', padding: 18, borderRadius: 10, alignItems: 'center' }
});`,

  // --- DETAILS SCREEN ---
  'src/screens/DetailsScreen.js': `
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
});`,

  // --- CART SCREEN ---
  'src/screens/CartScreen.js': `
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
});`,

  // --- CHECKOUT & SUCCESS ---
  'src/screens/CheckoutScreen.js': `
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
});`,

  'src/screens/SuccessScreen.js': `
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
});`,

  // --- ROOT APP ---
  'App.js': `
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { CartProvider } from './src/context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </CartProvider>
  );
}`
};

// Execution logic
console.log('🚀 Building Food App Structure...');

folders.forEach(folder => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
    console.log('Created folder: ' + folder);
  }
});

Object.entries(files).forEach(([file, content]) => {
  fs.writeFileSync(path.join(process.cwd(), file), content.trim());
  console.log('Created file: ' + file);
});

console.log('✅ Done! Run "npx expo start" to launch your app.');