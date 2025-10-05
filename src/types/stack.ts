import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Welcome: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
