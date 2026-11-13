import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import firebase from '../config/config';

import { aulas } from '../data/aulas';
import NajaMensagem from '../components/NajaMensagem';
import Botao from '../components/Botao';
import BotaoVoltar from '../components/BotaoVoltar';

const falasNaja = [
  'Começando do zero? Perfeito! Até a maior programadora começou com um print()!',
  'Variáveis são como potinhos para guardar informações. Eu guardaria meus lanchinhos também!',
  'Hora da matemática! Prometo que nenhum número será mordido durante a explicação.',
  'Hoje nossos programas vão aprender a conversar. Finalmente alguém para ouvir minhas teorias!',
  'Você chegou ao desafio final! Estou orgulhosa... e um pouquinho emocionada.'
];

export default function BibliotecaScreen({ navigation }) {
  const [licoes, setLicoes] = useState({});
  const [aulaAberta, setAulaAberta] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const usuario = firebase.auth().currentUser;

    if (!usuario) {
      setCarregando(false);
      return;
    }

    const ref = firebase.database().ref(
      'usuarios/' + usuario.uid + '/licoes'
    );

    function atualizar(snapshot) {
      setLicoes(snapshot.val() || {});
      setCarregando(false);
    }

    ref.on('value', atualizar, erro => {
      console.log('Erro na Biblioteca:', erro);
      setCarregando(false);
    });

    return () => ref.off('value', atualizar);
  }, []);

  if (!aulaAberta) {
    return (
      <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Biblioteca</Text>
        <Text style={styles.subtitulo}>Seu cantinho de conhecimento!</Text>

        <NajaMensagem
          imagem={require('../assets/naja/naja_feliz.png')}
          fala="Bem-vindo à minha biblioteca! Aqui eu ensino a teoria e você pratica na Jornada. Combinado?"
        />

        <Text style={styles.secao}>Portfólios de estudo</Text>

        {carregando ? (
          <ActivityIndicator size="large" color="#348F75" />
        ) : (
          aulas.map(aula => {
            const status = licoes[aula.id];
            const anterior = licoes[aula.id - 1];

            const liberada =
              aula.id === 1 ||
              anterior === 'concluida' ||
              anterior === 'perfeita';

            const cor = !liberada
              ? '#919191'
              : status === 'perfeita'
                ? '#B78A35'
                : '#348F75';

            return (
              <TouchableOpacity
                key={aula.id}
                style={[styles.card, !liberada && styles.bloqueado]}
                onPress={() => setAulaAberta(aula)}
                disabled={!liberada}
              >
                <View style={[styles.icone, !liberada && styles.iconeBloqueado]}>
                  <Ionicons
                    name={liberada ? 'book-outline' : 'lock-closed-outline'}
                    size={25}
                    color={cor}
                  />
                </View>

                <View style={styles.info}>
                  <Text style={styles.numero}>PORTFÓLIO {aula.id}</Text>
                  <Text style={styles.cardTitulo}>{aula.titulo}</Text>
                  <Text style={styles.descricao}>{aula.descricao}</Text>

                  <Text style={[styles.status, { color: cor }]}>
                    {!liberada
                      ? 'Bloqueado'
                      : status === 'perfeita'
                        ? 'Atividade gabaritada!'
                        : status === 'concluida'
                          ? 'Atividade concluída!'
                          : 'Disponível para leitura'}
                  </Text>
                </View>

                {liberada && (
                  <Ionicons name="chevron-forward" size={22} color="#348F75" />
                )}
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <BotaoVoltar
        texto="Voltar à Biblioteca"
        onPress={() => setAulaAberta(null)}
      />

      <Text style={styles.numero}>PORTFÓLIO {aulaAberta.id}</Text>
      <Text style={styles.tituloAula}>{aulaAberta.titulo}</Text>
      <Text style={styles.subtitulo}>{aulaAberta.descricao}</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_feliz.png')}
        fala={falasNaja[aulaAberta.id - 1]}
      />

      <View style={styles.cardTexto}>
        <Text style={styles.texto}>{aulaAberta.introducao}</Text>
      </View>

      {aulaAberta.topicos.map((topico, i) => (
        <View key={i} style={styles.cardTexto}>
          <Text style={styles.topicoTitulo}>
            {i + 1}. {topico.titulo}
          </Text>

          <Text style={styles.texto}>{topico.texto}</Text>

          {topico.codigo && (
            <View style={styles.codigo}>
              <Text style={styles.label}>CÓDIGO PYTHON</Text>
              <Text style={styles.codigoTexto}>{topico.codigo}</Text>
            </View>
          )}

          {topico.saida && (
            <View style={styles.saida}>
              <Text style={styles.labelVerde}>RESULTADO</Text>
              <Text style={styles.saidaTexto}>{topico.saida}</Text>
            </View>
          )}

          {topico.dica && (
            <View style={styles.dica}>
              <Ionicons name="bulb-outline" size={19} color="#B78A35" />
              <Text style={styles.dicaTexto}>{topico.dica}</Text>
            </View>
          )}
        </View>
      ))}

      <View style={styles.resumo}>
        <Text style={styles.topicoTitulo}>Resumo da aula</Text>

        {aulaAberta.resumo.map((item, i) => (
          <View key={i} style={styles.resumoItem}>
            <Ionicons name="checkmark-circle" size={18} color="#348F75" />
            <Text style={styles.texto}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.final}>
        <Text style={styles.texto}>{aulaAberta.dicaFinal}</Text>

        <Botao
          titulo="Ir para atividade"
          onPress={() => {
            const id = aulaAberta.id;
            setAulaAberta(null);
            navigation.getParent()?.navigate('Licao', { licaoId: id });
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  container: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#263D39' },
  subtitulo: { fontSize: 14, color: '#647873', marginTop: 5, marginBottom: 18 },
  secao: { fontSize: 19, fontWeight: 'bold', color: '#263D39', marginBottom: 15 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E5EBE5', flexDirection: 'row', alignItems: 'center', gap: 12 },
  bloqueado: { opacity: 0.6 },
  icone: { width: 48, height: 48, borderRadius: 13, backgroundColor: '#E5F5EC', alignItems: 'center', justifyContent: 'center' },
  iconeBloqueado: { backgroundColor: '#EDEDED' },
  info: { flex: 1 },
  numero: { fontSize: 11, fontWeight: 'bold', color: '#348F75', marginBottom: 5 },
  cardTitulo: { fontSize: 17, fontWeight: 'bold', color: '#263D39' },
  descricao: { fontSize: 13, color: '#647873', marginTop: 4 },
  status: { fontSize: 12, fontWeight: 'bold', marginTop: 9 },
  tituloAula: { fontSize: 27, fontWeight: 'bold', color: '#263D39' },
  cardTexto: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 17, marginTop: 14, borderWidth: 1, borderColor: '#E5EBE5' },
  topicoTitulo: { fontSize: 17, fontWeight: 'bold', color: '#263D39', marginBottom: 10 },
  texto: { fontSize: 14, lineHeight: 22, color: '#263D39' },
  codigo: { backgroundColor: '#263D39', borderRadius: 10, padding: 13, marginTop: 12 },
  label: { color: '#72CBA8', fontSize: 10, fontWeight: 'bold', marginBottom: 7 },
  labelVerde: { color: '#348F75', fontSize: 10, fontWeight: 'bold', marginBottom: 7 },
  codigoTexto: { color: '#FFFFFF', fontSize: 13, lineHeight: 21, fontFamily: 'monospace' },
  saidaTexto: { color: '#263D39', fontSize: 13, lineHeight: 21, fontFamily: 'monospace' },
  saida: { backgroundColor: '#F1F5F1', borderRadius: 10, padding: 13, marginTop: 10 },
  dica: { backgroundColor: '#FFF5DF', borderRadius: 10, padding: 12, marginTop: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  dicaTexto: { flex: 1, color: '#785B27', fontSize: 13, lineHeight: 20 },
  resumo: { backgroundColor: '#E5F5EC', borderRadius: 16, padding: 18, marginTop: 16 },
  resumoItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginTop: 10 },
  final: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16 }
});