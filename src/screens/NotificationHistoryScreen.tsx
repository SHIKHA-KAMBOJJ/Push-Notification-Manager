import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';

interface HistoryItem {
  id: string;
  title: string;
  scheduledAt: string;
}

const NotificationHistoryScreen: React.FC = () => {
  // Demo data (can be replaced with AsyncStorage / backend later)
  const [history] = useState<HistoryItem[]>([
    {
      id: '1',
      title: 'Sample Notification',
      scheduledAt: new Date().toLocaleString(),
    },
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No notifications scheduled yet.
          </Text>
        }
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>
              Scheduled at: {item.scheduledAt}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default NotificationHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  card: {
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 12,
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 4,
  },
  date: {
    fontSize: 13,
    color: '#6B7280',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#6B7280',
  },
});
