import { useState, useEffect } from 'react';
import { View, StyleSheet, StatusBar, ActivityIndicator } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import firebase from './config/config';

import LoginScreen from './screens/LoginScreen';
import InicioScreen from './screens/InicioScreen';
import JornadaScreen from './screens/JornadaScreen';
import LicaoScreen from './screens/LicaoScreen';
import PerfilScreen from './screens/PerfilScreen';
import ConquistasScreen from './screens/ConquistasScreen';
import ComunidadeScreen from './screens/ComunidadeScreen';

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
      aoAbrirLicao={(id) =>
        navigation.getParent().navigate('Licao', { licaoId: id })
      }
    />
  );
}

function MenuAbas() {
  const icones = {
    Inicio: 'home',
    Jornada: 'map',
    Comunidade: 'people',
    Conquistas: 'trophy',
    Perfil: 'person',
  };

  return (
    <SafeAreaView style={styles.areaSegura} edges={['top']}>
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

        <Tab.Screen
          name="Jornada"
          component={Jornada}
        />

        <Tab.Screen
          name="Comunidade"
          component={ComunidadeScreen}
        />

        <Tab.Screen
          name="Conquistas"
          component={ConquistasScreen}
        />

        <Tab.Screen
          name="Perfil"
          component={PerfilScreen}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const cancelar = firebase.auth().onAuthStateChanged((pessoa) => {
      setUsuario(pessoa);
      setCarregando(false);
    });

    return () => cancelar();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#348F75" />
        </View>
      ) : (
        <NavigationContainer>
          {usuario ? (
            <Stack.Navigator
              screenOptions={{
                contentStyle: { backgroundColor: '#FFF9F1' },
                headerStyle: { backgroundColor: '#FFF9F1' },
                headerTintColor: '#263D39',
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
          ) : (
            <Stack.Navigator>
              <Stack.Screen
                name="Login"
                component={LoginScreen}
                options={{ headerShown: false }}
              />
            </Stack.Navigator>
          )}
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF9F1',
  },
  areaSegura: {
    flex: 1,
    backgroundColor: '#FFF9F1',
  },
});