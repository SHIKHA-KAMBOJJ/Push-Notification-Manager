
import messaging from '@react-native-firebase/messaging';
import axios from 'axios';

export async function requestPermissionAndGetToken() {
  await messaging().requestPermission();
  const token = await messaging().getToken();
  console.log('FCM TOKEN 👉', token);
  return token;
}

export async function sendPushNotification(
  serverKey: string,
  token: string,
  title: string,
  body: string,
  data: Record<string, string> = {},
) {
  await axios.post(
    'https://fcm.googleapis.com/fcm/send',
    {
      to: token,
      notification: {
        title,
        body,
      },
      data,
    },
    {
      headers: {
        Authorization: `key=${serverKey}`,
        'Content-Type': 'application/json',
      },
    },
  );
}
