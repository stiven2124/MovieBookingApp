import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, SafeAreaView } from 'react-native';
import apiClient from '../api/apiClient'; // Uses the configured apiClient

export default function UpdateBookingScreen({ route, navigation }) {
  const { res } = route.params;
  const [seats, setSeats] = useState(res.seats_count || res.seatsCount || 1);

  const handleUpdate = async () => {
    try {
      // apiClient handles the Authorization header automatically via interceptor
      await apiClient.put(`/reservation/${res.reservation_id}`, { 
        seatsCount: seats 
      });

      Alert.alert("Success", "Updated successfully");
      navigation.goBack();
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to update reservation";
      Alert.alert("Error", errorMessage);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Update Booking</Text>
      <Text style={styles.movieTitle}>{res.title}</Text>
      
      <Text style={styles.label}>Number of People:</Text>
      <View style={styles.counter}>
        <TouchableOpacity style={styles.countBtn} onPress={() => setSeats(Math.max(1, seats - 1))}>
          <Text style={styles.btnText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.countText}>{seats}</Text>
        <TouchableOpacity style={styles.countBtn} onPress={() => setSeats(seats + 1)}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
        <Text style={styles.saveBtnText}>Save Changes</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, color: '#FFF', fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  movieTitle: { fontSize: 18, color: '#FF6B6B', marginBottom: 30, textAlign: 'center' },
  label: { color: '#AAA', fontSize: 16, marginBottom: 10, textAlign: 'center' },
  counter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  countBtn: { padding: 20, backgroundColor: '#333', borderRadius: 12, marginHorizontal: 20 },
  countText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  btnText: { color: '#FFF', fontSize: 24 },
  saveBtn: { backgroundColor: '#FF6B6B', padding: 18, borderRadius: 12, alignItems: 'center' },
  saveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});