import { View, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import InicioScreen from './screens/InicioScreen';
import JornadaScreen from './screens/JornadaScreen';
import LicaoScreen from './screens/LicaoScreen';
import TelaVazia from './screens/TelaVazia';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Inicio({ navigation }) {
  return (
    <View style={styles.centro}>
      <InicioScreen
        aoIniciar={() => navigation.navigate('Jornada')}
      />
    </View>
  );
}

function Jornada({ navigation }) {
  return (
    <JornadaScreen
      aoAbrirLicao={() => navigation.getParent().navigate('Licao')}
    />
  );
}

function Arena() {
  return <TelaVazia titulo="Arena" />;
}

function Colecao() {
  return <TelaVazia titulo="Coleção" />;
}

function Perfil() {
  return <TelaVazia titulo="Perfil" />;
}

function MenuAbas() {
  const icones = {
    Inicio: 'home',
    Jornada: 'map',
    Arena: 'flash',
    Colecao: 'bag',
    Perfil: 'person',
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#348F75',
        tabBarInactiveTintColor: '#647873',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5EBE5',
        },
        sceneStyle: {
          backgroundColor: '#FFF9F1',
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={icones[route.name]}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Inicio"
        component={Inicio}
        options={{ title: 'Início' }}
      />
      <Tab.Screen name="Jornada" component={Jornada} />
      <Tab.Screen name="Arena" component={Arena} />
      <Tab.Screen
        name="Colecao"
        component={Colecao}
        options={{ title: 'Coleção' }}
      />
      <Tab.Screen name="Perfil" component={Perfil} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />

      <Stack.Navigator
        screenOptions={{
          contentStyle: { backgroundColor: '#FFF9F1' },
          headerStyle: { backgroundColor: '#FFF9F1' },
          headerTintColor: '#263D39',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Principal"
          component={MenuAbas}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Licao"
          component={LicaoScreen}
          options={{ title: 'Anacode • Lição' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF9F1',
  },
});