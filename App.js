import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaHome from './components/TelaHome';
import TelaAddRestaurante from './components/TelaAddRestaurante';
import TelaRestaurante from './components/TelaRestaurante';
import TelaEditaRestaurante from './components/TelaEditaRestaurante';
import TelaDeleteRestaurante from './components/TelaDeleteRestaurante';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={TelaHome} />
        <Stack.Screen name="Novo Restaurante" component={TelaAddRestaurante} />
        <Stack.Screen name="Restaurante" component={TelaRestaurante} />
        <Stack.Screen name="Atualiza Restaurante" component={TelaEditaRestaurante} />
        <Stack.Screen name="Exclui Restaurante" component={TelaDeleteRestaurante} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
