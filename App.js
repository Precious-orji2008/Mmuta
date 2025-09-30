import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Navigator from './navigation/Navigator';


function App() {
  // const isDarkMode = useColorScheme() === 'dark';

  // return (
  //   <SafeAreaProvider>
  //     <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
  //     <AppContent />
  //   </SafeAreaProvider>
  // );

  return(
    <NavigationContainer>
      <Navigator/>
    </NavigationContainer>
  );

}

export default App;
