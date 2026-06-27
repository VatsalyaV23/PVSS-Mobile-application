import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import Login from '../src/screens/Login';
import { AuthContext } from '../src/context/AuthContext';

describe('Login Screen', () => {
  const loginMock = jest.fn();

  const wrapper = ({ children }) => (
    <AuthContext.Provider value={{ login: loginMock, isLoading: false }}>
      {children}
    </AuthContext.Provider>
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByText, getByLabelText } = render(<Login />, { wrapper });
    expect(getByText('Alert - Login')).toBeTruthy();
    expect(getByLabelText('Email')).toBeTruthy();
    expect(getByLabelText('Password')).toBeTruthy();
  });

  it('shows error when fields are empty', () => {
    const { getByText, getByRole } = render(<Login />, { wrapper });
    fireEvent.press(getByRole('button', { name: 'Login' }));
    expect(getByText('Please enter email and password')).toBeTruthy();
  });

  it('calls login on valid inputs', async () => {
    loginMock.mockResolvedValue({ success: true });
    const { getByLabelText, getByRole, queryByText } = render(<Login />, { wrapper });
    fireEvent.changeText(getByLabelText('Email'), 'test@example.com');
    fireEvent.changeText(getByLabelText('Password'), 'password123');
    fireEvent.press(getByRole('button', { name: 'Login' }));
    await waitFor(() => expect(loginMock).toHaveBeenCalledWith('test@example.com', 'password123'));
    expect(queryByText('Please enter email and password')).toBeNull();
  });

  it('shows error on failed login', async () => {
    loginMock.mockResolvedValue({ success: false, error: 'Invalid credentials' });
    const { getByLabelText, getByRole, findByText } = render(<Login />, { wrapper });
    fireEvent.changeText(getByLabelText('Email'), 'wrong@example.com');
    fireEvent.changeText(getByLabelText('Password'), 'wrongpass');
    fireEvent.press(getByRole('button', { name: 'Login' }));
    expect(await findByText('Invalid credentials')).toBeTruthy();
  });
});
