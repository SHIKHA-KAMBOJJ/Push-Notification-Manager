import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NotificationTemplate} from '../app/slices/templateSlice';

interface Props {
  template: NotificationTemplate;
  onEdit: () => void;
  onSchedule: () => void;
}

const TemplateCard: React.FC<Props> = ({
  template,
  onEdit,
  onSchedule,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>{template.title}</Text>
        <Text style={styles.message} numberOfLines={2}>
          {template.message}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onSchedule}>
          <Text style={styles.scheduleText}>Schedule</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TemplateCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F9FAFB',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  content: {
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  message: {
    fontSize: 14,
    color: '#4B5563',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  editText: {
    color: '#2563EB',
    fontWeight: '600',
  },
  scheduleText: {
    color: '#059669',
    fontWeight: '600',
  },
});
