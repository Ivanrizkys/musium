import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';

import { NavigationProp } from '@/types/stack';

export default function Home() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View>
      <Text className="text-xl font-bold text-blue-500">Home</Text>
      <Button onPress={() => navigation.navigate('Welcome')}>
        Go to Welcome
      </Button>
    </View>
  );
}
