import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { Text, Button, Badge, ActivityIndicator } from 'react-native-paper';
import { getDashboardsData, approveNodalRegistration } from '../api/api';
import { AuthContext } from '../context/AuthContext';
import LetterItem from '../components/LetterItem';
import { theme } from '../theme/theme';

export default function AdminDashboard() {
  const { userInfo } = useContext(AuthContext);
  const [nodalRegistrations, setNodalRegistrations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getDashboardsData('Admin');
      setNodalRegistrations(data.nodalRegistrations || []);
      setNotifications(data.notifications || []);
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

  const handleApproveReject = async (nodalId, approved) => {
    try {
      await approveNodalRegistration(nodalId, approved);
      Alert.alert(
        'Success',
        approved ? 'Nodal user approved.' : 'Nodal user rejected.',
      );
      fetchData();
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to update status.');
    }
  };

  const renderNodalItem = ({ item }) => (
    <View style={styles.nodalCard}>
      <Text style={styles.nodalName}>{item.fullName}</Text>
      <Text style={styles.nodalDept}>{item.department}</Text>
      <Badge
        size={24}
        style={[
          styles.statusBadge,
          item.status === 'Pending'
            ? styles.statusPending
            : item.status === 'Approved'
            ? styles.statusApproved
            : styles.statusRejected,
        ]}
      >
        {item.status}
      </Badge>
      {item.status === 'Pending' && (
        <View style={styles.actionButtons}>
          <Button
            mode="contained"
            onPress={() => handleApproveReject(item.id, true)}
            style={[styles.button, { backgroundColor: theme.colors.success }]}
            compact
          >
            Approve
          </Button>
          <Button
            mode="contained"
            onPress={() => handleApproveReject(item.id, false)}
            style={[styles.button, { backgroundColor: theme.colors.error }]}
            compact
          >
            Reject
          </Button>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome, {userInfo?.fullName || 'Admin'}</Text>
      <Text style={styles.sectionTitle}>Pending Nodal Registrations</Text>
      {loading ? (
        <ActivityIndicator animating size="large" />
      ) : nodalRegistrations.length === 0 ? (
        <Text style={styles.emptyText}>No pending registrations.</Text>
      ) : (
        <FlatList
          data={nodalRegistrations}
          keyExtractor={item => item.id.toString()}
          renderItem={renderNodalItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}
      <Text style={styles.sectionTitle}>Notifications</Text>
      <ScrollView style={styles.notificationsContainer}>
        {notifications.length === 0 ? (
          <Text style={styles.emptyText}>No new notifications.</Text>
        ) : (
          notifications.map((note, idx) => (
            <Text key={idx} style={styles.notificationText}>
              • {note}
            </Text>
          ))
        )}
      </ScrollView>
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
  nodalCard: {
    backgroundColor: theme.colors.surface,
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
  },
  nodalName: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  nodalDept: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  statusPending: {
    backgroundColor: theme.colors.warning,
    color: theme.colors.onWarning,
  },
  statusApproved: {
    backgroundColor: theme.colors.success,
    color: theme.colors.onSuccess,
  },
  statusRejected: {
    backgroundColor: theme.colors.error,
    color: theme.colors.onError,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  button: {
    marginRight: 10,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginVertical: 12,
  },
  notificationsContainer: {
    maxHeight: 150,
    marginTop: 8,
  },
  notificationText: {
    fontSize: 14,
    color: theme.colors.textPrimary,
    marginBottom: 6,
  },
});
