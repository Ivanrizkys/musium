import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '@/pages/home';
import Welcome from '@/pages/welcome';
import { RootStackParamList } from '@/types/stack';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppRootStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Home"
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Welcome" component={Welcome} />
    </Stack.Navigator>
  );
}
