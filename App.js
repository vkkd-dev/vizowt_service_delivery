import React from 'react';
import { StatusBar } from 'react-native';
import RootNavigation from './pages/Navigation/navigation';
import { NavigationContainer } from '@react-navigation/native'
import { MyColors } from './assets/MyColors';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <NavigationContainer>
        <StatusBar
          barStyle={'light-content'}
          backgroundColor={MyColors.primary}
        />
        <RootNavigation />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

export default App;