import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import { TextInput, Button, Text, ActivityIndicator } from 'react-native-paper';
import { verifyOTP } from '../api/api';
import { theme } from '../theme/theme';

export default function OTPScreen({ route, navigation }) {
  const { email } = route.params;
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp) {
      setError('Please enter the OTP.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await verifyOTP(email, otp.trim());
      setLoading(false);
      Alert.alert(
        'Success',
        'OTP verified. A temporary password has been sent to your email.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }],
      );
    } catch (err) {
      setLoading(false);
      setError(err.message || 'OTP verification failed.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Text style={styles.title}>OTP Verification</Text>
          <Text style={styles.emailText}>Email: {email}</Text>
          <TextInput
            label="OTP Code"
            mode="outlined"
            keyboardType="numeric"
            value={otp}
            onChangeText={setOtp}
            style={styles.input}
          />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          {isLoading ? (
            <ActivityIndicator animating color={theme.colors.primary} />
          ) : (
            <Button
              mode="contained"
              onPress={handleVerify}
              style={styles.button}
              contentStyle={{ paddingVertical: 6 }}
            >
              Verify OTP
            </Button>
          )}
          <Button
            onPress={() => navigation.goBack()}
            style={styles.linkButton}
            uppercase={false}
          >
            Back to Forgot Password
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
    marginBottom: 8,
    alignSelf: 'center',
  },
  emailText: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
    color: theme.colors.textSecondary,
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
