import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Badge, Card } from 'react-native-paper';
import { theme } from '../theme/theme';

export default function LetterItem({ letter, onApprove, onReject }) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.title}>{letter.title}</Text>
        <Text style={styles.description}>{letter.description}</Text>
        <Badge
          size={24}
          style={[
            styles.statusBadge,
            letter.status === 'Pending'
              ? styles.statusPending
              : letter.status === 'Approved'
              ? styles.statusApproved
              : styles.statusRejected,
          ]}
        >
          {letter.status}
        </Badge>
        <View style={styles.buttonsRow}>
          {letter.status === 'Pending' && (
            <>
              <Button
                mode="contained"
                onPress={onApprove}
                style={[styles.button, { backgroundColor: theme.colors.success }]}
                compact
              >
                Approve
              </Button>
              <Button
                mode="contained"
                onPress={onReject}
                style={[styles.button, { backgroundColor: theme.colors.error }]}
                compact
              >
                Reject
              </Button>
            </>
          )}
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    backgroundColor: theme.colors.surface,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    color: theme.colors.textPrimary,
  },
  description: {
    fontSize: 14,
    marginBottom: 8,
    color: theme.colors.textSecondary,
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
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  button: {
    marginRight: 10,
  },
});
