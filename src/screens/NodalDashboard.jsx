import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  RefreshControl,
} from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import { getDashboardsData, updateLetterStatus } from '../api/api';
import { AuthContext } from '../context/AuthContext';
import LetterItem from '../components/LetterItem';
import { theme } from '../theme/theme';

export default function NodalDashboard() {
  const { userInfo } = useContext(AuthContext);
  const [letters, setLetters] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getDashboardsData('Nodal');
      setLetters(data.letters || []);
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

  const handleApproveReject = async (letterId, approved) => {
    try {
      await updateLetterStatus(letterId, approved ? 'Approved' : 'Rejected');
      Alert.alert(
        'Success',
        approved ? 'Letter approved.' : 'Letter rejected.',
      );
      fetchData();
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to update letter status.');
    }
  };

  const renderLetter = ({ item }) => (
    <LetterItem
      letter={item}
      onApprove={() => handleApproveReject(item.id, true)}
      onReject={() => handleApproveReject(item.id, false)}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome, {userInfo?.fullName || 'Nodal'}</Text>
      <Text style={styles.sectionTitle}>Letters Pending Approval</Text>
      {loading ? (
        <ActivityIndicator animating size="large" />
      ) : letters.length === 0 ? (
        <Text style={styles.emptyText}>No letters pending approval.</Text>
      ) : (
        <FlatList
          data={letters}
          keyExtractor={item => item.id.toString()}
          renderItem={renderLetter}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}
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
