import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import DateTimePicker from '@react-native-community/datetimepicker';

import {RootState} from '../app/store';
import {scheduleLocalNotification} from '../services/localNotificationService';

const ScheduleNotificationScreen: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const {templateId} = route.params;

  const template = useSelector((state: RootState) =>
    state.templates.templates.find(t => t.id === templateId),
  );

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  if (!template) {
    return (
      <View style={styles.container}>
        <Text>Template not found</Text>
      </View>
    );
  }

  const handleSchedule = async () => {
    await scheduleLocalNotification(
      template.title,
      template.message,
      date,
    );

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{template.title}</Text>
      <Text style={styles.message}>{template.message}</Text>

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowPicker(true)}>
        <Text style={styles.dateText}>
          Schedule at: {date.toLocaleString()}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          display="default"
          onChange={(_, selectedDate) => {
            setShowPicker(false);
            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
        />
      )}

      <TouchableOpacity
        style={styles.scheduleButton}
        onPress={handleSchedule}>
        <Text style={styles.scheduleButtonText}>
          Schedule Notification
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ScheduleNotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 20,
  },
  dateButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    marginBottom: 20,
  },
  dateText: {
    color: '#111827',
  },
  scheduleButton: {
    backgroundColor: '#059669',
    paddingVertical: 12,
    borderRadius: 6,
  },
  scheduleButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
});
