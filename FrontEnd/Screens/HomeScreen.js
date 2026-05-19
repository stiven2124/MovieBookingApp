import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  ActivityIndicator, SafeAreaView, TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

export default function HomeScreen({ navigation }) {
  const [theatres, setTheatres] = useState([]);
  const [filteredTheatres, setFilteredTheatres] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => checkAuthStatus());
    return unsubscribe;
  }, [navigation]);

  const checkAuthStatus = async () => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      setIsLoggedIn(true);
      loadUserData();
      fetchTheatres();
    } else {
      setIsLoggedIn(false);
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('userData');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setUserName(parsed.name || parsed.email?.split('@')[0] || 'Movie Fan');
      }
    } catch (e) { setUserName('Movie Fan'); }
  };

  const fetchTheatres = async () => {
    try {
      // Use apiClient instead of fetch
      const response = await apiClient.get('/theatre');
      // response.data is where the data lives in axios
      if (Array.isArray(response.data)) {
        setTheatres(response.data);
        setFilteredTheatres(response.data);
      }
    } catch (error) {
      console.log('Error fetching theaters:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderTheatreCard = ({ item }) => {
    return (
      <TouchableOpacity 
        style={styles.card}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Show', { 
          theatreId: item.theatre_id, 
          theatreName: item.name 
        })}
      >
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="film" size={24} color="#FF6B6B" />
          </View>
          <View style={styles.cardTextContent}>
            <Text style={styles.cardTitle}>{item.name || 'StageDoor Multiplex'}</Text>
            <Text style={styles.cardLocation}>
              <Ionicons name="location-sharp" size={13} color="#FF6B6B" /> {item.location || 'Cinema District'}
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#444" />
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.badge}><Text style={styles.badgeText}>4K Laser</Text></View>
          <View style={styles.badge}><Text style={styles.badgeText}>Dolby Atmos</Text></View>
        </View>
      </TouchableOpacity>
    );
  };

  if (!isLoggedIn && !loading) {
    return (
      <View style={styles.authContainer}>
        <Ionicons name="ticket" size={100} color="#FF6B6B" />
        <Text style={styles.title}>StageDoor</Text>
        <Text style={styles.subtitle}>Log in to book your cinematic seats instantly</Text>
        <TouchableOpacity style={styles.authButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.authButtonText}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.registerButton} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.registerButtonText}>Create an account</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.welcomeText}>Welcome back 👋</Text>
          <Text style={styles.nameText}>{userName}</Text>
        </View>
        
        <View style={styles.headerActions}>
          {/* New My Bookings Button */}
          <TouchableOpacity 
            style={[styles.logoutButton, { marginRight: 10 }]} 
            onPress={() => navigation.navigate('UserRes')}
          >
            <Ionicons name="bookmark-outline" size={22} color="#FFF" />
          </TouchableOpacity>

          {/* Logout Button */}
          <TouchableOpacity 
            style={styles.logoutButton} 
            onPress={async () => { await AsyncStorage.clear(); setIsLoggedIn(false); }}
          >
            <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#666" style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search cinemas or locations..." 
          placeholderTextColor="#666" 
          value={searchQuery} 
          onChangeText={(t) => { 
            setSearchQuery(t); 
            setFilteredTheatres(theatres.filter(th => th.name?.toLowerCase().includes(t.toLowerCase()))); 
          }} 
        />
      </View>

      <Text style={styles.sectionTitle}>Explore Nearest Cinemas</Text>

      <FlatList
        data={filteredTheatres}
        keyExtractor={(item) => (item.id || item._id)?.toString()}
        renderItem={renderTheatreCard}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16 },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  welcomeText: { color: '#666', fontSize: 14 },
  nameText: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  logoutButton: { padding: 12, backgroundColor: '#1E1E1E', borderRadius: 14, borderWidth: 1, borderColor: '#2A2A2A' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E1E', borderRadius: 14, marginHorizontal: 24, paddingHorizontal: 16, height: 50, borderWidth: 1, borderColor: '#2A2A2A', marginBottom: 20 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: '#FFF', fontSize: 15 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginHorizontal: 24, marginBottom: 16 },
  listContainer: { paddingHorizontal: 24, paddingBottom: 20 },
  card: { backgroundColor: '#1E1E1E', borderRadius: 18, padding: 18, marginBottom: 16, borderWidth: 1, borderColor: '#2A2A2A' },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#2A1F1F', justifyContent: 'center', alignItems: 'center' },
  cardTextContent: { flex: 1, marginLeft: 14 },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  cardLocation: { color: '#AAA', fontSize: 13, marginTop: 4 },
  cardFooter: { flexDirection: 'row', marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderColor: '#2A2A2A' },
  badge: { backgroundColor: '#262626', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginRight: 8 },
  badgeText: { color: '#AAA', fontSize: 11, fontWeight: '600' },
  authContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212', padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFF', marginTop: 20 },
  subtitle: { color: '#AAA', marginBottom: 40, textAlign: 'center' },
  authButton: { backgroundColor: '#FF6B6B', padding: 16, borderRadius: 12, width: '100%', marginBottom: 16, alignItems: 'center' },
  authButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  registerButton: { backgroundColor: 'transparent', padding: 16, borderRadius: 12, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  registerButtonText: { color: '#FF6B6B', fontWeight: 'bold', fontSize: 16 }
});