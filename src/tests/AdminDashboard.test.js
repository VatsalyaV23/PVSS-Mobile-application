import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AdminDashboard from '../src/screens/AdminDashboard';
import * as api from '../src/api/api';
import { AuthContext } from '../src/context/AuthContext';

jest.mock('../src/api/api');

describe('AdminDashboard', () => {
  const userInfo = { fullName: 'Admin User' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches and displays nodal registrations', async () => {
    api.getDashboardsData.mockResolvedValue({
      nodalRegistrations: [
        { id: 1, fullName: 'Nodal One', department: 'Dept1', status: 'Pending' },
        { id: 2, fullName: 'Nodal Two', department: 'Dept2', status: 'Approved' },
      ],
      notifications: ['New nodal request'],
    });

    const { getByText, findByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <AdminDashboard />
      </AuthContext.Provider>,
    );

    expect(await findByText('Nodal One')).toBeTruthy();
    expect(getByText('Pending')).toBeTruthy();
    expect(getByText('Nodal Two')).toBeTruthy();
    expect(getByText('Approved')).toBeTruthy();
    expect(getByText('New nodal request')).toBeTruthy();
  });

  it('handles approve and reject buttons', async () => {
    api.getDashboardsData.mockResolvedValue({
      nodalRegistrations: [{ id: 1, fullName: 'Nodal One', department: 'Dept1', status: 'Pending' }],
      notifications: [],
    });
    api.approveNodalRegistration.mockResolvedValue({});

    const { getByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <AdminDashboard />
      </AuthContext.Provider>,
    );

    await waitFor(() => getByText('Approve'));

    fireEvent.press(getByText('Approve'));
    await waitFor(() => expect(api.approveNodalRegistration).toHaveBeenCalledWith(1, true));

    fireEvent.press(getByText('Reject'));
    await waitFor(() => expect(api.approveNodalRegistration).toHaveBeenCalledWith(1, false));
  });
});
