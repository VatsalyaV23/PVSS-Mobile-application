import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import NodalDashboard from '../src/screens/NodalDashboard';
import * as api from '../src/api/api';
import { AuthContext } from '../src/context/AuthContext';

jest.mock('../src/api/api');

describe('NodalDashboard', () => {
  const userInfo = { fullName: 'Nodal User' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches and displays letters', async () => {
    api.getDashboardsData.mockResolvedValue({
      letters: [
        { id: 1, title: 'Letter 1', description: 'Desc 1', status: 'Pending' },
        { id: 2, title: 'Letter 2', description: 'Desc 2', status: 'Approved' },
      ],
      notifications: ['Letter status changed'],
    });

    const { getByText, findByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <NodalDashboard />
      </AuthContext.Provider>,
    );

    expect(await findByText('Letter 1')).toBeTruthy();
    expect(getByText('Pending')).toBeTruthy();
    expect(getByText('Letter 2')).toBeTruthy();
    expect(getByText('Approved')).toBeTruthy();
    expect(getByText('Letter status changed')).toBeTruthy();
  });

  it('handles approve and reject actions', async () => {
    api.getDashboardsData.mockResolvedValue({
      letters: [{ id: 1, title: 'Letter 1', description: 'Desc 1', status: 'Pending' }],
      notifications: [],
    });
    api.updateLetterStatus.mockResolvedValue({});

    const { getByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <NodalDashboard />
      </AuthContext.Provider>,
    );

    await waitFor(() => getByText('Approve'));

    fireEvent.press(getByText('Approve'));
    await waitFor(() => expect(api.updateLetterStatus).toHaveBeenCalledWith(1, 'Approved'));

    fireEvent.press(getByText('Reject'));
    await waitFor(() => expect(api.updateLetterStatus).toHaveBeenCalledWith(1, 'Rejected'));
  });
});
