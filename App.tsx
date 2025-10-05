import { NavigationContainer } from '@react-navigation/native';

import './global.css';
import AppRootStack from '@/routes';
import { PortalHost } from '@/components/primitives/portal';

function App() {
  return (
    <NavigationContainer>
      <AppRootStack />
      <PortalHost />
    </NavigationContainer>
  );
}

export default App;
