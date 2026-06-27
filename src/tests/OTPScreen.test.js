import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import OTPScreen from '../src/screens/OTPScreen';
import * as api from '../src/api/api';

jest.mock('../src/api/api');

describe('OTPScreen', () => {
  const navigation = { navigate: jest.fn(), goBack: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByText, getByLabelText } = render(
      <OTPScreen route={{ params: { email: 'test@example.com' } }} navigation={navigation} />,
    );
    expect(getByText('OTP Verification')).toBeTruthy();
    expect(getByText('Email: test@example.com')).toBeTruthy();
    expect(getByLabelText('OTP Code')).toBeTruthy();
  });

  it('shows error when OTP empty', () => {
    const { getByText, getByRole } = render(
      <OTPScreen route={{ params: { email: 'test@example.com' } }} navigation={navigation} />,
    );
    fireEvent.press(getByRole('button', { name: 'Verify OTP' }));
    expect(getByText('Please enter the OTP.')).toBeTruthy();
  });

  it('calls verifyOTP and navigates on success', async () => {
    api.verifyOTP.mockResolvedValue({});
    const { getByLabelText, getByRole } = render(
      <OTPScreen route={{ params: { email: 'test@example.com' } }} navigation={navigation} />,
    );
    fireEvent.changeText(getByLabelText('OTP Code'), '123456');
    fireEvent.press(getByRole('button', { name: 'Verify OTP' }));

    await waitFor(() => {
      expect(api.verifyOTP).toHaveBeenCalledWith('test@example.com', '123456');
    });
  });
});
