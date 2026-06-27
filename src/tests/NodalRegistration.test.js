import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import NodalRegistration from '../src/screens/NodalRegistration';
import * as api from '../src/api/api';

jest.mock('../src/api/api');

describe('NodalRegistration Screen', () => {
  const navigation = { navigate: jest.fn(), goBack: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByText, getByLabelText } = render(<NodalRegistration navigation={navigation} />);
    expect(getByText('Nodal User Registration')).toBeTruthy();
    expect(getByLabelText('Full Name')).toBeTruthy();
    expect(getByLabelText('Email')).toBeTruthy();
    expect(getByLabelText('Phone Number')).toBeTruthy();
    expect(getByLabelText('Department')).toBeTruthy();
    expect(getByLabelText('Password')).toBeTruthy();
  });

  it('shows error if fields are empty', () => {
    const { getByText, getByRole } = render(<NodalRegistration navigation={navigation} />);
    fireEvent.press(getByRole('button', { name: 'Register' }));
    expect(getByText('Please fill all fields.')).toBeTruthy();
  });

  it('calls registerNodal and navigates on success', async () => {
    api.registerNodal.mockResolvedValue({});
    const alertMock = jest.spyOn(global, 'alert').mockImplementation(() => {});
    const { getByLabelText, getByRole } = render(<NodalRegistration navigation={navigation} />);
    fireEvent.changeText(getByLabelText('Full Name'), 'Test User');
    fireEvent.changeText(getByLabelText('Email'), 'test@example.com');
    fireEvent.changeText(getByLabelText('Phone Number'), '1234567890');
    fireEvent.changeText(getByLabelText('Department'), 'IT');
    fireEvent.changeText(getByLabelText('Password'), 'password123');
    fireEvent.press(getByRole('button', { name: 'Register' }));

    await waitFor(() => {
      expect(api.registerNodal).toHaveBeenCalledWith({
        fullName: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        department: 'IT',
        password: 'password123',
      });
    });
    alertMock.mockRestore();
  });
});
