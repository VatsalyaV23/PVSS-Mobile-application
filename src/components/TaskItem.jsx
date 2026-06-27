import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput as RNTextInput,
} from 'react-native';
import { Text, Button, Badge, Card } from 'react-native-paper';
import { theme } from '../theme/theme';

export default function TaskItem({ task, onAssign, onSubmitReport, onReadTask }) {
  const [reportText, setReportText] = useState('');
  const [showReportInput, setShowReportInput] = useState(false);

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.description}>{task.description}</Text>
        <Badge
          size={24}
          style={[
            styles.statusBadge,
            task.status === 'Pending'
              ? styles.statusPending
              : task.status === 'In Progress'
              ? styles.statusInProgress
              : styles.statusCompleted,
          ]}
        >
          {task.status}
        </Badge>
        <Text style={styles.dueDate}>Due: {task.dueDate || 'N/A'}</Text>
        <View style={styles.buttonsRow}>
          {onAssign && (
            <Button
              mode="contained"
              onPress={() => onAssign(task.id, task.officerId || null)}
              style={[styles.button, { backgroundColor: theme.colors.primary }]}
              compact
            >
              Assign
            </Button>
          )}
          {onReadTask && (
            <Button
              mode="outlined"
              onPress={() => onReadTask(task)}
              style={styles.button}
              compact
            >
              Read Aloud
            </Button>
          )}
          {onSubmitReport && (
            <Button
              mode="contained"
              onPress={() => setShowReportInput(!showReportInput)}
              style={[styles.button, { backgroundColor: theme.colors.accent }]}
              compact
            >
              {showReportInput ? 'Cancel' : 'Report'}
            </Button>
          )}
        </View>
        {showReportInput && (
          <>
            <RNTextInput
              style={styles.reportInput}
              multiline
              numberOfLines={3}
              placeholder="Enter report"
              value={reportText}
              onChangeText={setReportText}
            />
            <Button
              mode="contained"
              onPress={() => {
                onSubmitReport(reportText);
                setReportText('');
                setShowReportInput(false);
              }}
              style={[styles.button, { marginTop: 8 }]}
            >
              Submit Report
            </Button>
          </>
        )}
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
    marginBottom: 4,
  },
  statusPending: {
    backgroundColor: theme.colors.warning,
    color: theme.colors.onWarning,
  },
  statusInProgress: {
    backgroundColor: theme.colors.accent,
    color: theme.colors.onAccent,
  },
  statusCompleted: {
    backgroundColor: theme.colors.success,
    color: theme.colors.onSuccess,
  },
  dueDate: {
    fontSize: 12,
    marginBottom: 8,
    color: theme.colors.textSecondary,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  button: {
    marginRight: 10,
  },
  reportInput: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.outline,
    borderWidth: 1,
    borderRadius: 4,
    padding: 8,
    textAlignVertical: 'top',
  },
});
