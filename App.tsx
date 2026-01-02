import React, { useEffect } from 'react';
import {Provider} from 'react-redux';
import {store} from './src/app/store';
import AppNavigator from './src/navigation/AppNavigator';
import {requestPermissionAndGetToken} from './src/services/fcmService';

useEffect(() => {
    requestPermissionAndGetToken();
  }, []);

const App = () => {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
};

export default App;
