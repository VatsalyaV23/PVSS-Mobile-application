import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ForgotPassword from '../src/screens/ForgotPassword';
import * as api from '../src/api/api';

jest.mock('../src/api/api');

describe('ForgotPassword Screen', () => {
  const navigation = { navigate: jest.fn(), goBack: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByText, getByLabelText } = render(<ForgotPassword navigation={navigation} />);
    expect(getByText('Forgot Password')).toBeTruthy();
    expect(getByLabelText('Email')).toBeTruthy();
  });

  it('shows error when email is empty', () => {
    const { getByText, getByRole } = render(<ForgotPassword navigation={navigation} />);
    fireEvent.press(getByRole('button', { name: 'Request OTP' }));
    expect(getByText('Please enter your email.')).toBeTruthy();
  });

  it('calls requestPasswordReset and navigates on success', async () => {
    api.requestPasswordReset.mockResolvedValue({});
    const { getByLabelText, getByRole } = render(<ForgotPassword navigation={navigation} />);
    fireEvent.changeText(getByLabelText('Email'), 'test@example.com');
    fireEvent.press(getByRole('button', { name: 'Request OTP' }));

    await waitFor(() => {
      expect(api.requestPasswordReset).toHaveBeenCalledWith('test@example.com');
      expect(navigation.navigate).toHaveBeenCalledWith('OTPScreen', { email: 'test@example.com' });
    });
  });
});
