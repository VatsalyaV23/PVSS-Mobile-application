import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  RefreshControl,
} from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import { getDashboardsData, assignTaskToOfficer, fetchPendingTasks } from '../api/api';
import { AuthContext } from '../context/AuthContext';
import TaskItem from '../components/TaskItem';
import NotificationPopup from '../components/NotificationPopup';
import { theme } from '../theme/theme';

export default function DepartmentDashboard() {
  const { userInfo } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getDashboardsData('Department');
      setTasks(data.tasks || []);
      setNotifications(data.notifications || []);

      if (data.pendingCount > 0) {
        setPopupMessage(`You have ${data.pendingCount} pending tasks.`);
        setPopupVisible(true);
      } else if (data.inProgressCount > 0) {
        setPopupMessage(`You have ${data.inProgressCount} tasks in progress.`);
        setPopupVisible(true);
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to fetch data.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const handleAssign = async (taskId, officerId) => {
    try {
      await assignTaskToOfficer(taskId, officerId);
      Alert.alert('Success', 'Task assigned to officer.');
      fetchData();
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to assign task.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome, {userInfo?.fullName || 'Department'}</Text>
      <Text style={styles.sectionTitle}>Assigned Letters / Tasks</Text>
      {loading ? (
        <ActivityIndicator animating size="large" />
      ) : tasks.length === 0 ? (
        <Text style={styles.emptyText}>No tasks assigned.</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onAssign={handleAssign}
              onSubmitReport={() => {}}
              onReadTask={() => {}}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}
      <NotificationPopup
        visible={popupVisible}
        message={popupMessage}
        onDismiss={() => setPopupVisible(false)}
      />
      <Text style={styles.sectionTitle}>Notifications</Text>
      {notifications.length === 0 ? (
        <Text style={styles.emptyText}>No new notifications.</Text>
      ) : (
        notifications.map((note, idx) => (
          <Text key={idx} style={styles.notificationText}>
            • {note}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.colors.background,
  },
  welcome: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    color: theme.colors.primary,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    color: theme.colors.textPrimary,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginVertical: 12,
  },
  notificationText: {
    fontSize: 14,
    color: theme.colors.textPrimary,
    marginBottom: 6,
  },
});
