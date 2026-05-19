import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, Text, View, FlatList, ActivityIndicator, SafeAreaView, TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import apiClient from '../api/apiClient';

export default function ShowScreen({ route, navigation }) {
  const { theatreId, theatreName } = route.params;
  
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShows();
  }, []);

  const fetchShows = async () => {
    try {
      // Using apiClient instead of fetch
      const response = await apiClient.get(`/show/theatre/${theatreId}`);
      
      // axios automatically parses the JSON
      setShows(response.data);
    } catch (error) {
      console.error('Error fetching shows:', error);
      // Optional: Alert the user if the fetch fails
      Alert.alert('Error', 'Could not load shows. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}><ActivityIndicator size="large" color="#FF6B6B" /></View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{theatreName}</Text>
      </View>

      {/* Movies List */}
      <FlatList
        data={shows}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Booking', { 
              showId: item.show_id, // Ensure this matches the ID field from your database
              movieTitle: item.title 
            })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.movieTitle}>{item.title || 'Untitled Movie'}</Text>
              <View style={styles.ageBadge}>
                <Text style={styles.ageText}>{item.age_rating || 'NR'}</Text>
              </View>
            </View>
            
            <Text style={styles.description} numberOfLines={2}>
              {item.description || 'No description available.'}
            </Text>
            
            <View style={styles.footer}>
              <Ionicons name="time-outline" size={16} color="#FF6B6B" />
              <Text style={styles.duration}>{item.duration || 0} mins</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No shows available.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginLeft: 15 },
  
  // Card Styles
  card: { 
    backgroundColor: '#1E1E1E', 
    padding: 20, 
    marginHorizontal: 20, 
    marginBottom: 15, 
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A' 
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 8 
  },
  movieTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', flex: 1 },
  ageBadge: { 
    backgroundColor: '#333', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 6 
  },
  ageText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  description: { color: '#AAA', fontSize: 14, marginBottom: 12, lineHeight: 20 },
  footer: { flexDirection: 'row', alignItems: 'center' },
  duration: { color: '#FF6B6B', fontSize: 14, marginLeft: 6, fontWeight: '600' },
  
  emptyText: { color: '#666', textAlign: 'center', marginTop: 50 }
});