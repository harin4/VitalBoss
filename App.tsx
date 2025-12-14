import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Router from './src/screens/router';
import { enableScreens } from 'react-native-screens';

enableScreens();

const App = () => (
  <SafeAreaProvider>
    <NavigationContainer>
      <Router />
    </NavigationContainer>
  </SafeAreaProvider>
);

export default App;
