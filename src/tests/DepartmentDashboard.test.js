import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import DepartmentDashboard from '../src/screens/DepartmentDashboard';
import * as api from '../src/api/api';
import { AuthContext } from '../src/context/AuthContext';

jest.mock('../src/api/api');

describe('DepartmentDashboard', () => {
  const userInfo = { fullName: 'Department User' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches and displays tasks and notifications', async () => {
    api.getDashboardsData.mockResolvedValue({
      tasks: [
        { id: 1, title: 'Task 1', description: 'Desc 1', status: 'Pending', dueDate: '2024-07-01' },
      ],
      notifications: ['New report submitted'],
      pendingCount: 1,
      inProgressCount: 0,
    });

    const { getByText, findByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <DepartmentDashboard />
      </AuthContext.Provider>,
    );

    expect(await findByText('Task 1')).toBeTruthy();
    expect(getByText('Pending')).toBeTruthy();
    expect(getByText('New report submitted')).toBeTruthy();
  });

  it('handles assign task', async () => {
    api.getDashboardsData.mockResolvedValue({
      tasks: [{ id: 1, title: 'Task 1', description: 'Desc 1', status: 'Pending' }],
      notifications: [],
      pendingCount: 0,
      inProgressCount: 0,
    });
    api.assignTaskToOfficer.mockResolvedValue({});

    const { getByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <DepartmentDashboard />
      </AuthContext.Provider>,
    );

    await waitFor(() => getByText('Assign'));

    fireEvent.press(getByText('Assign'));
    await waitFor(() => expect(api.assignTaskToOfficer).toHaveBeenCalled());
  });
});
