import React, { useState, useContext } from 'react';
import {
  View,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { TextInput, Button, Text, ActivityIndicator } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import { theme } from '../theme/theme';

const logoUri =
  'https://cdn-icons-png.flaticon.com/512/847/847969.png';

export default function Login({ navigation }) {
  const { login, isLoading } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    setError('');
    const result = await login(email.trim(), password);
    if (!result.success) {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Image source={{ uri: logoUri }} style={styles.logo} />
          <Text style={styles.title}>Alert - Login</Text>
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
            <ActivityIndicator animating={true} color={theme.colors.primary} />
          ) : (
            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.button}
              contentStyle={{ paddingVertical: 6 }}
            >
              Login
            </Button>
          )}
          <Button
            onPress={() => navigation.navigate('NodalRegistration')}
            style={styles.linkButton}
            uppercase={false}
          >
            Register as Nodal User
          </Button>
          <Button
            onPress={() => navigation.navigate('ForgotPassword')}
            style={styles.linkButton}
            uppercase={false}
          >
            Forgot Password?
          </Button>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.primary,
    alignSelf: 'center',
    marginBottom: 24,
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
