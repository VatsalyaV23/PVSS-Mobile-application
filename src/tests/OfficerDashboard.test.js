import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import OfficerDashboard from '../src/screens/OfficerDashboard';
import * as api from '../src/api/api';
import * as tts from '../src/utils/textToSpeech';
import { AuthContext } from '../src/context/AuthContext';

jest.mock('../src/api/api');
jest.mock('../src/utils/textToSpeech');

describe('OfficerDashboard', () => {
  const userInfo = { fullName: 'Officer User' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches and displays tasks and notifications', async () => {
    api.getDashboardsData.mockResolvedValue({
      tasks: [
        { id: 1, title: 'Task 1', description: 'Desc 1', status: 'Pending', dueDate: '2024-07-01' },
      ],
      notifications: ['New assigned task'],
      pendingCount: 1,
      inProgressCount: 0,
    });

    const { getByText, findByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <OfficerDashboard />
      </AuthContext.Provider>,
    );

    expect(await findByText('Task 1')).toBeTruthy();
    expect(getByText('Pending')).toBeTruthy();
    expect(getByText('New assigned task')).toBeTruthy();
  });

  it('calls speak when Read Aloud pressed', async () => {
    api.getDashboardsData.mockResolvedValue({
      tasks: [{ id: 1, title: 'Task 1', description: 'Desc 1', status: 'Pending' }],
      notifications: [],
      pendingCount: 0,
      inProgressCount: 0,
    });

    const { getByText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <OfficerDashboard />
      </AuthContext.Provider>,
    );

    await waitFor(() => getByText('Read Aloud'));

    fireEvent.press(getByText('Read Aloud'));
    expect(tts.speak).toHaveBeenCalled();
  });

  it('submits report', async () => {
    api.getDashboardsData.mockResolvedValue({
      tasks: [{ id: 1, title: 'Task 1', description: 'Desc 1', status: 'Pending' }],
      notifications: [],
      pendingCount: 0,
      inProgressCount: 0,
    });
    api.submitReport.mockResolvedValue({});

    const { getByText, getByPlaceholderText } = render(
      <AuthContext.Provider value={{ userInfo }}>
        <OfficerDashboard />
      </AuthContext.Provider>,
    );

    await waitFor(() => getByText('Report'));
    fireEvent.press(getByText('Report'));
    const input = getByPlaceholderText('Enter report');
    fireEvent.changeText(input, 'This is my report');
    fireEvent.press(getByText('Submit Report'));

    await waitFor(() => expect(api.submitReport).toHaveBeenCalledWith({ taskId: 1, report: 'This is my report' }));
  });
});
