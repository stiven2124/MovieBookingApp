import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing Info', 'Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      // Use apiClient instead of fetch
      const response = await apiClient.post('/user/login', { email, password });

      // axios automatically parses JSON, so 'data' is the response body
      const data = response.data;

      // Save token and user object
      await AsyncStorage.setItem('userToken', data.token || '');
      await AsyncStorage.setItem('userData', JSON.stringify(data.user || { email }));

      navigation.replace('Home');
    // } catch (error) {
    //   // Use the error response from the server if available
    //   const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Invalid email or password.';
    //   Alert.alert('Authentication Failed', errorMessage);
    // } finally {
    //   setLoading(false);
    // }
    } catch (error) {
  if (error.response) {
    // The server responded with an error (e.g., 401, 404, 500)
    console.log("Server responded with:", error.response.data);
    Alert.alert("Server Error", JSON.stringify(error.response.data));
  } else if (error.request) {
    // The request was made but no response was received
    console.log("No response received. Check your IP/Network.");
    Alert.alert("Network Error", "Could not connect to 192.168.2.2:4000");
  } else {
    console.log("Error", error.message);
    Alert.alert("Error", error.message);
  }
} finally {
  setLoading(false);
}
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="film" size={50} color="#FF6B6B" />
          </View>
          <Text style={styles.title}>StageDoor</Text>
          <Text style={styles.subtitle}>Log in to book your cinematic seats instantly</Text>
        </View>

        <View style={styles.formContainer}>
          
          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color="#888" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Email Address" 
              placeholderTextColor="#666"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              placeholderTextColor="#666"
              secureTextEntry={secureText}
              autoCapitalize="none"
              autoCorrect={false}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setSecureText(!secureText)}>
              <Ionicons 
                name={secureText ? "eye-off-outline" : "eye-outline"} 
                size={20} 
                color="#888" 
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]} 
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.linkContainer} 
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.linkText}>
              New to StageDoor? <Text style={styles.linkHighlight}>Create an account</Text>
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  headerContainer: { alignItems: 'center', marginBottom: 40 },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 16,
  },
  title: { fontSize: 36, fontWeight: 'bold', color: '#FFF', letterSpacing: 1 },
  subtitle: { fontSize: 14, color: '#AAA', textAlign: 'center', marginTop: 8, paddingHorizontal: 30 },
  formContainer: { width: '100%' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 58,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: '#FFF', fontSize: 16 },
  button: {
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    height: 58,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonDisabled: { backgroundColor: '#444' },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  linkContainer: { alignItems: 'center', marginTop: 24 },
  linkText: { color: '#AAA', fontSize: 14 },
  linkHighlight: { color: '#FF6B6B', fontWeight: 'bold' },
});