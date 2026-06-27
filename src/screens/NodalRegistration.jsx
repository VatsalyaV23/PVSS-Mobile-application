import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { TextInput, Button, Text, ActivityIndicator } from 'react-native-paper';
import { registerNodal } from '../api/api';
import { theme } from '../theme/theme';

export default function NodalRegistration({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!fullName || !email || !phoneNumber || !department || !password) {
      setError('Please fill all fields.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await registerNodal({
        fullName,
        email,
        phoneNumber,
        department,
        password,
      });
      setLoading(false);
      Alert.alert(
        'Registration Submitted',
        'Your registration request has been sent to the Admin for verification. You will receive your ID and password once approved.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }],
      );
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Nodal User Registration</Text>
        <TextInput
          label="Full Name"
          mode="outlined"
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
          autoComplete="name"
        />
        <TextInput
          label="Email"
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          autoComplete="email"
        />
        <TextInput
          label="Phone Number"
          mode="outlined"
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          style={styles.input}
          autoComplete="tel"
        />
        <TextInput
          label="Department"
          mode="outlined"
          value={department}
          onChangeText={setDepartment}
          style={styles.input}
        />
        <TextInput
          label="Password"
          mode="outlined"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          autoComplete="password"
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        {isLoading ? (
          <ActivityIndicator animating color={theme.colors.primary} />
        ) : (
          <Button
            mode="contained"
            onPress={handleRegister}
            style={styles.button}
            contentStyle={{ paddingVertical: 6 }}
          >
            Register
          </Button>
        )}
        <Button
          onPress={() => navigation.goBack()}
          style={styles.linkButton}
          uppercase={false}
        >
          Back to Login
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  scrollContainer: {
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: 24,
    alignSelf: 'center',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginVertical: 12,
  },
  linkButton: {
    marginTop: 8,
  },
  errorText: {
    color: theme.colors.error,
    marginBottom: 12,
    textAlign: 'center',
  },
});
