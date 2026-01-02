import React from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {sendPushNotification} from '../services/fcmService';
import {RootState} from '../app/store';
import TemplateCard from '../components/TemplateCard';


const SERVER_KEY = 'PASTE_YOUR_SERVER_KEY_HERE';
const DEVICE_TOKEN = 'PASTE_YOUR_DEVICE_TOKEN_HERE';

const TemplateListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const templates = useSelector(
    (state: RootState) => state.templates.templates,
  );

  return (
    <View style={styles.container}>
      {/* Header actions */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('TemplateEditor')}>
          <Text style={styles.primaryButtonText}>+ New Template</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('NotificationHistory')}>
          <Text style={styles.secondaryButtonText}>History</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
  onPress={() =>
    sendPushNotification(
      
      SERVER_KEY,
      DEVICE_TOKEN,
      'FCM Push Test',
      'This is a remote push notification',
      {type: 'test'},
    )
  }
>
  <Text>Send FCM Push</Text>
</TouchableOpacity>

      {/* Template list */}
      <FlatList
        data={templates}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingBottom: 20}}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No templates created yet.
          </Text>
        }
        renderItem={({item}) => (
          <TemplateCard
            template={item}
            onEdit={() =>
              navigation.navigate('TemplateEditor', {
                templateId: item.id,
              })
            }
            onSchedule={() =>
              navigation.navigate('ScheduleNotification', {
                templateId: item.id,
              })
            }
          />
        )}
      />


    </View>
  );
};

export default TemplateListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
  },
  secondaryButtonText: {
    color: '#2563EB',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#666',
  },
});
