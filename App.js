import { useState, useEffect } from 'react';
import {
  View, StyleSheet, ActivityIndicator
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import firebase from './config/config';

import LoginScreen from './screens/LoginScreen';
import BibliotecaScreen from './screens/BibliotecaScreen';
import JornadaScreen from './screens/JornadaScreen';
import LicaoScreen from './screens/LicaoScreen';
import ComunidadeScreen from './screens/ComunidadeScreen';
import ConquistasScreen from './screens/ConquistasScreen';
import PerfilScreen from './screens/PerfilScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Jornada({ navigation }) {
  return (
    <JornadaScreen
      aoAbrirLicao={id =>
        navigation.getParent().navigate('Licao', {
          licaoId: id
        })
      }
    />
  );
}

function MenuAbas() {
  const icones = {
    Biblioteca: 'library',
    Jornada: 'map',
    Comunidade: 'people',
    Conquistas: 'trophy',
    Perfil: 'person'
  };

  return (
    <SafeAreaView style={styles.area} edges={['top']}>
      <Tab.Navigator
        initialRouteName="Biblioteca"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#348F75',
          tabBarInactiveTintColor: '#647873',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E5EBE5'
          },
          sceneStyle: {
            backgroundColor: '#FFF9F1'
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name={icones[route.name]}
              size={size}
              color={color}
            />
          )
        })}
      >
        <Tab.Screen name="Biblioteca" component={BibliotecaScreen} />
        <Tab.Screen name="Jornada" component={Jornada} />
        <Tab.Screen name="Comunidade" component={ComunidadeScreen} />
        <Tab.Screen name="Conquistas" component={ConquistasScreen} />
        <Tab.Screen name="Perfil" component={PerfilScreen} />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const cancelar = firebase.auth().onAuthStateChanged(pessoa => {
      setUsuario(pessoa);
      setCarregando(false);
    });

    return cancelar;
  }, []);

  return (
    <SafeAreaProvider>

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#348F75" />
        </View>
      ) : (
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#FFF9F1' }
            }}
          >
            {usuario ? (
              <>
                <Stack.Screen
                  name="Principal"
                  component={MenuAbas}
                />

                <Stack.Screen
                  name="Licao"
                  component={LicaoScreen}
                />
              </>
            ) : (
              <Stack.Screen
                name="Login"
                component={LoginScreen}
              />
            )}
          </Stack.Navigator>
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
    backgroundColor: '#FFF9F1'
  },
  area: {
    flex: 1,
    backgroundColor: '#FFF9F1'
  }
});