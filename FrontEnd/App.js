import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import 'react-native-gesture-handler';

// Import your existing screens
import RegisterScreen from './Screens/RegisterScreen';
import LoginScreen from './Screens/LogInScreen';
import HomeScreen from './Screens/HomeScreen';
import ShowScreen from './Screens/ShowScreen';
import BookingScreen from './Screens/BookingScreen';
// Import your new screens
import UserResScreen from './Screens/UserResScreen';
import UpdateBookingScreen from './Screens/UpdateBookingScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <View style={styles.container}>
      {/* Light status bar icons (time, battery) since our app theme is dark */}
      <StatusBar style="light" />
      
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false, // Hides the default white navigation bar
            cardStyle: { backgroundColor: '#121212' }, // Prevents white flashes
            animationEnabled: true, // Enables smooth transitions
          }}
        >
          {/* Authentication Flow */}
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          
          {/* Main Application Flow */}
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Show" component={ShowScreen} />
          <Stack.Screen name="Booking" component={BookingScreen} />
          
          {/* New Reservation Screens */}
          <Stack.Screen name="UserRes" component={UserResScreen} />
          <Stack.Screen name="UpdateBooking" component={UpdateBookingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});