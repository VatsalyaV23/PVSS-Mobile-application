import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { TextInput, Button, Text, ActivityIndicator } from 'react-native-paper';
import { requestPasswordReset } from '../api/api';
import { theme } from '../theme/theme';

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setLoading] = useState(false);

  const handleRequestReset = async () => {
    if (!email) {
      setError('Please enter your email.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await requestPasswordReset(email.trim());
      setLoading(false);
      navigation.navigate('OTPScreen', { email: email.trim() });
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to request password reset.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Text style={styles.title}>Forgot Password</Text>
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
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          {isLoading ? (
            <ActivityIndicator animating color={theme.colors.primary} />
          ) : (
            <Button
              mode="contained"
              onPress={handleRequestReset}
              style={styles.button}
              contentStyle={{ paddingVertical: 6 }}
            >
              Request OTP
            </Button>
          )}
          <Button
            onPress={() => navigation.goBack()}
            style={styles.linkButton}
            uppercase={false}
          >
            Back to Login
          </Button>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  inner: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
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
