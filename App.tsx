
import React, { useState } from 'react';
import Tabs from './navigation/tab';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screen/splash-screen/splash';


 function App():JSX.Element {
  const [isLoading, setIsLoading] = useState <boolean>(true);
  return isLoading ? <SplashScreen setIsLoading={setIsLoading}/> : <SafeAreaProvider>
       <Tabs/>
    </SafeAreaProvider>;
}

// function App() {
//   return (
//     <SafeAreaProvider>
//        <Tabs/>
//     </SafeAreaProvider>
//   );
// }

export default App;
