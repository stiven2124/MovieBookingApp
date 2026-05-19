import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

export default function BookingScreen({ route, navigation }) {
  // Safe extraction of parameters
  const { showId, movieTitle } = route.params || {};
  
  const [times, setTimes] = useState([]);
  const [selectedTimeObj, setSelectedTimeObj] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShowtimes();
  }, [showId]);

  const fetchShowtimes = async () => {
    try {
      setLoading(true);
      // No more hardcoded IP here!
      const response = await apiClient.get(`/show/times/${showId}`);
      setTimes(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Fetch Error:", error);
      Alert.alert("Error", "Failed to load showtimes.");
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    try {
      // You don't need to manually get the token here if 
      // your apiClient is configured to attach it automatically.
      // If not, just use:
      const response = await apiClient.post('/reservation', {
        showId: showId,
        showTimeId: selectedTimeObj.show_time_id,
        seatsCount: ticketCount
      });

      // apiClient automatically checks response.ok via status codes
      Alert.alert("Success", "Booking confirmed!");
      navigation.navigate('Home');
      
    } catch (error) {
      // apiClient will throw an error if the request fails
      Alert.alert("Booking Failed", error.response?.data?.error || "Please try again.");
    }
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#FF6B6B" /></View>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{movieTitle || "Movie Details"}</Text>
      
      <Text style={styles.label}>Select Time:</Text>
      <View style={styles.timeContainer}>
        {times.map((t) => (
          <TouchableOpacity 
            key={t.show_time_id.toString()} 
            style={[styles.timeBtn, selectedTimeObj?.show_time_id === t.show_time_id && styles.selected]}
            onPress={() => setSelectedTimeObj(t)}
          >
            <Text style={styles.timeText}>{t.show_time?.substring(0, 5)}</Text>
            <Text style={styles.dateText}>{t.show_date?.split('T')[0]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Number of People:</Text>
      <View style={styles.counter}>
        <TouchableOpacity onPress={() => setTicketCount(Math.max(1, ticketCount - 1))} style={styles.countBtn}>
          <Text style={styles.btnText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.countText}>{ticketCount}</Text>
        <TouchableOpacity onPress={() => setTicketCount(ticketCount + 1)} style={styles.countBtn}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={[styles.bookBtn, !selectedTimeObj && {backgroundColor: '#555'}]} 
        disabled={!selectedTimeObj}
        onPress={handleBooking}
      >
        <Text style={styles.bookBtnText}>Confirm Booking</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#121212' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, color: '#FFF', fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, color: '#AAA', marginBottom: 10 },
  timeContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  timeBtn: { padding: 12, backgroundColor: '#1E1E1E', borderRadius: 8, marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: '#333', alignItems: 'center', minWidth: 90 },
  selected: { backgroundColor: '#FF6B6B', borderColor: '#FF6B6B' },
  timeText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  dateText: { color: '#AAA', fontSize: 10, marginTop: 4 },
  counter: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  countBtn: { padding: 15, backgroundColor: '#333', borderRadius: 8 },
  countText: { color: '#FFF', marginHorizontal: 20, fontSize: 18 },
  btnText: { color: '#FFF', fontSize: 18 },
  bookBtn: { backgroundColor: '#FF6B6B', padding: 15, borderRadius: 12, alignItems: 'center' },
  bookBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});