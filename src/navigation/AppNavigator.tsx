import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import TemplateListScreen from '../screens/TemplateListScreen';
import TemplateEditorScreen from '../screens/TemplateEditorScreen';
import ScheduleNotificationScreen from '../screens/ScheduleNotificationScreen';
import NotificationHistoryScreen from '../screens/NotificationHistoryScreen';

export type RootStackParamList = {
  TemplateList: undefined;
  TemplateEditor: {templateId?: string};
  ScheduleNotification: {templateId: string};
  NotificationHistory: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="TemplateList"
        screenOptions={{
          headerTitleAlign: 'center',
        }}>
        <Stack.Screen
          name="TemplateList"
          component={TemplateListScreen}
          options={{title: 'Notification Templates'}}
        />

        <Stack.Screen
          name="TemplateEditor"
          component={TemplateEditorScreen}
          options={{title: 'Create / Edit Template'}}
        />

        <Stack.Screen
          name="ScheduleNotification"
          component={ScheduleNotificationScreen}
          options={{title: 'Schedule Notification'}}
        />

        <Stack.Screen
          name="NotificationHistory"
          component={NotificationHistoryScreen}
          options={{title: 'Notification History'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
