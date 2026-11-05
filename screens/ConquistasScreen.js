import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import firebase from '../config/config';
import NajaMensagem from '../components/NajaMensagem';
import { obterConquistas } from '../data/conquistas';

export default function ConquistasScreen() {
  const [perfil, setPerfil] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const usuario = firebase.auth().currentUser;
    if (!usuario) return;

    const ref = firebase.database().ref('usuarios/' + usuario.uid);

    function receber(snapshot) {
      setPerfil(snapshot.val());
      setErro('');
    }

    ref.on('value', receber, () => {
      setErro('Erro ao carregar as conquistas.');
    });

    return () => ref.off('value', receber);
  }, []);

  const conquistas = obterConquistas(perfil);

  const obtidas = conquistas.filter(
    c => c.atual >= c.meta
  ).length;

  const platina = obtidas === 15;
  const total = obtidas + (platina ? 1 : 0);

  const cores = {
    Bronze: '#AD754F',
    Prata: '#78848A',
    Ouro: '#B78A35',
    Secreta: '#647873'
  };

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.titulo}>Conquistas</Text>
      <Text style={styles.subtitulo}>
        Seu legado como programador
      </Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_orgulhosa.png')}
        fala={platina
          ? 'VOCÊ CONSEGUIU A PLATINA! Estou oficialmente sem palavras!'
          : 'Um programador coleciona bugs... e troféus! Melhor focar nos troféus.'}
      />

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      {perfil ? (
        <>
          <View style={styles.resumo}>
            <Ionicons name="trophy" size={35} color="#B78A35" />

            <Text style={styles.contador}>{total} / 16</Text>

            <Text style={styles.subtitulo}>
              Troféus desbloqueados
            </Text>

            <View style={styles.barra}>
              <View
                style={[
                  styles.progresso,
                  { width: `${total / 16 * 100}%` }
                ]}
              />
            </View>
          </View>

          {conquistas.map(c => {
            const completa = c.atual >= c.meta;
            const secreta = c.secreta && !completa;

            return (
              <View key={c.id} style={styles.card}>
                <View style={styles.icone}>
                  <Ionicons
                    name={secreta ? 'lock-closed' : c.icone}
                    size={28}
                    color={completa ? cores[c.raridade] : '#A5ACA8'}
                  />
                </View>

                <View style={styles.info}>
                  <Text style={styles.nome}>
                    {secreta ? '???' : c.nome}
                  </Text>

                  <Text style={styles.descricao}>
                    {secreta
                      ? 'Conquista secreta'
                      : c.descricao}
                  </Text>

                  <Text style={[
                    styles.estado,
                    { color: completa ? '#348F75' : '#647873' }
                  ]}>
                    {completa
                      ? 'Conquistada!'
                      : secreta
                        ? 'Bloqueada'
                        : `${Math.min(c.atual, c.meta)} / ${c.meta}`}
                  </Text>
                </View>

                <Ionicons
                  name={completa ? 'checkmark-circle' : 'lock-closed'}
                  size={22}
                  color={completa ? '#348F75' : '#A5ACA8'}
                />
              </View>
            );
          })}

          <View style={styles.platina}>
            <Ionicons
              name="diamond"
              size={40}
              color={platina ? '#B78A35' : '#A5ACA8'}
            />

            <Text style={styles.nome}>Platina Anacode</Text>

            <Text style={styles.descricao}>
              Desbloqueie todas as outras conquistas.
            </Text>

            <Text style={styles.estado}>
              {platina ? 'PLATINA DESBLOQUEADA!' : `${obtidas} / 15`}
            </Text>
          </View>
        </>
      ) : (
        <Text style={styles.descricao}>
          {erro || 'Carregando suas conquistas...'}
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  container: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#263D39' },
  subtitulo: { fontSize: 14, color: '#647873', marginTop: 5 },

  resumo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginVertical: 15
  },
  contador: {
    fontSize: 30, fontWeight: 'bold',
    color: '#263D39', marginTop: 5
  },
  barra: {
    width: '100%', height: 9,
    backgroundColor: '#E3E9E3',
    borderRadius: 10, marginTop: 15, overflow: 'hidden'
  },
  progresso: { height: '100%', backgroundColor: '#72CBA8' },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  icone: {
    width: 50, height: 50,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center'
  },
  info: { flex: 1 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#263D39' },
  descricao: { fontSize: 13, color: '#647873', marginTop: 4 },
  estado: { fontSize: 12, fontWeight: 'bold', marginTop: 6 },

  platina: {
    backgroundColor: '#FFFBF0',
    borderWidth: 1,
    borderColor: '#E9C978',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginTop: 15
  },
  erro: { color: '#D65C65', marginVertical: 10 }
});
