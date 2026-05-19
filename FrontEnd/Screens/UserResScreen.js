import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, SafeAreaView, ActivityIndicator } from 'react-native';
import apiClient from '../api/apiClient';

export default function UserResScreen({ navigation }) {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      // apiClient handles the token injection automatically
      const response = await apiClient.get('/reservation/user');
      setReservations(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      Alert.alert("Error", "Could not fetch reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchReservations);
    return unsubscribe;
  }, [navigation]);

  const deleteRes = async (resId) => {
    try {
      await apiClient.delete(`/reservation/${resId}`);
      fetchReservations(); // Refresh list after deletion
    } catch (err) {
      Alert.alert("Error", "Could not cancel reservation");
    }
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color="#FF6B6B" />;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Bookings</Text>

      {reservations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No reservations found.</Text>
          <Text style={styles.subEmptyText}>Your future bookings will appear here.</Text>
        </View>
      ) : (
        <FlatList
          data={reservations}
          keyExtractor={(item, index) => (item.reservation_id ? item.reservation_id.toString() : index.toString())}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.title || "Unknown Movie"}</Text>
              <Text style={styles.info}>Date: {item.show_date ? item.show_date.split('T')[0] : "N/A"}</Text>
              <Text style={styles.info}>Time: {item.show_time ? item.show_time.substring(0, 5) : "N/A"}</Text>
              <Text style={styles.seats}>People: {item.seats_count ?? item.seatsCount ?? 0}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.updateBtn}
                  onPress={() => navigation.navigate('UpdateBooking', { res: item })}
                >
                  <Text style={styles.btnText}>Update</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => deleteRes(item.reservation_id)}
                >
                  <Text style={styles.btnText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 20 },
  card: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#333' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#FF6B6B', marginBottom: 5 },
  info: { color: '#AAA', fontSize: 14 },
  seats: { color: '#FFF', fontSize: 16, marginVertical: 10, fontWeight: '600' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  updateBtn: { backgroundColor: '#444', padding: 12, borderRadius: 8, flex: 0.48, alignItems: 'center' },
  deleteBtn: { backgroundColor: '#FF6B6B', padding: 12, borderRadius: 8, flex: 0.48, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  subEmptyText: { color: '#AAA', fontSize: 14 }
});