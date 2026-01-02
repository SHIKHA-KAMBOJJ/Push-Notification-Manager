import notifee, {
  AndroidImportance,
  TriggerType,
} from '@notifee/react-native';

/**
 * Create default notification channel (Android)
 */
export async function createNotificationChannel() {
  await notifee.createChannel({
    id: 'default',
    name: 'Default Notifications',
    importance: AndroidImportance.HIGH,
  });
}

/**
 * Schedule a local notification
 */
export async function scheduleLocalNotification(
  title: string,
  body: string,
  triggerDate: Date,
) {
  await createNotificationChannel();

  const trigger: { type: TriggerType.TIMESTAMP; timestamp: number } = {
    type: TriggerType.TIMESTAMP,
    timestamp: triggerDate.getTime(),
  };

  await notifee.createTriggerNotification(
    {
      title,
      body,
      android: {
        channelId: 'default',
      },
    },
    trigger,
  );
}
