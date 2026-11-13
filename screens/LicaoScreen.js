import { useState, useRef } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, Alert, Platform
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import firebase from '../config/config';

import Botao from '../components/Botao';
import BotaoVoltar from '../components/BotaoVoltar';
import NajaMensagem from '../components/NajaMensagem';

import { aula1, aula2, aula3, aula4, aula5, sortearQuestoes } from '../data/questoes';

const aulas = [aula1, aula2, aula3, aula4, aula5];

export default function LicaoScreen({ navigation, route }) {
  const id = Number(route.params?.licaoId) || 1;

  const [perguntas] = useState(() => sortearQuestoes(aulas[id - 1] || []));
  const [indice, setIndice] = useState(0);
  const [resposta, setResposta] = useState(null);
  const [verificou, setVerificou] = useState(false);
  const [resultados, setResultados] = useState([]);
  const [finalizou, setFinalizou] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const bloqueio = useRef(false);

  const pergunta = perguntas[indice];
  const acertos = resultados.filter(Boolean).length;
  const aprovado = acertos >= 3;
  const gabaritou = acertos === 5;

  function voltar() {
    navigation.navigate('Principal', { screen: 'Jornada' });
  }

  function selecionar(opcao) {
    setResposta(opcao);

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(erro => console.log(erro));
    }
  }

  async function salvar() {
    if (bloqueio.current) return;

    bloqueio.current = true;
    setSalvando(true);

    try {
      const usuario = firebase.auth().currentUser;

      if (!usuario) throw new Error('Usuário desconectado.');

      const ref = firebase.database().ref('usuarios/' + usuario.uid);

      const resultado = await ref.transaction(dados => {
        dados = dados || {};
        dados.licoes = dados.licoes || {};
        dados.recordes = dados.recordes || {};
        dados.estatisticas = dados.estatisticas || { acertos: 0, erros: 0 };

        const status = dados.licoes[id];
        const notaAnterior = status === 'perfeita' ? 5 : status === 'concluida' ? 3 : 0;
        const anterior = Math.max(Number(dados.recordes[id]) || 0, notaAnterior);
        const melhor = Math.max(anterior, acertos);

        dados.estatisticas.acertos = (Number(dados.estatisticas.acertos) || 0) + acertos;
        dados.estatisticas.erros = (Number(dados.estatisticas.erros) || 0) + 5 - acertos;
        dados.recordes[id] = melhor;

        if (melhor === 5) dados.licoes[id] = 'perfeita';
        else if (melhor >= 3) dados.licoes[id] = 'concluida';

        dados.xp = Math.max(0, (Number(dados.xp) || 0) + (melhor >= 3 ? melhor * 10 : 0) - (anterior >= 3 ? anterior * 10 : 0));
        dados.nivel = Math.floor(dados.xp / 100) + 1;

        return dados;
      });
      
      if (!resultado.committed) throw new Error('Não foi possível salvar a lição.');

      if (Platform.OS !== 'web') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      setFinalizou(true);

    } catch (erro) {
      console.log('Erro ao salvar:', erro);
      Alert.alert('Erro', erro.message);

    } finally {
      bloqueio.current = false;
      setSalvando(false);
    }
  }

  function continuar() {
    if (salvando || bloqueio.current) return;

    if (!verificou) {
      if (resposta === null) {
        Alert.alert('Atenção', 'Selecione uma alternativa!');
        return;
      }

      const acertou = resposta === pergunta.correta;

      setResultados(atual => [...atual, acertou]);
      setVerificou(true);

      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(acertou ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(erro => console.log(erro));
      }

      return;
    }

    if (indice === 4) {
      salvar();
    } else {
      setIndice(indice + 1);
      setResposta(null);
      setVerificou(false);
    }
  }

  if (perguntas.length !== 5) {
    return (
      <SafeAreaView style={styles.pagina} edges={['top', 'bottom']}>
        <View style={styles.areaVoltar}>
          <BotaoVoltar texto="Voltar à Jornada" onPress={voltar} />
        </View>
        <View style={styles.resultado}>
          <Text style={styles.titulo}>Lição indisponível.</Text>
          <Botao titulo="Voltar à Jornada" onPress={voltar} />
        </View>
      </SafeAreaView>
    );
  }

  if (finalizou) {
    return (
      <SafeAreaView style={styles.pagina} edges={['top', 'bottom']}>
        <View style={styles.areaVoltar}>
          <BotaoVoltar texto="Voltar à Jornada" onPress={voltar} />
        </View>

        <View style={styles.resultado}>
          <Image
            source={gabaritou ? require('../assets/naja/naja_empolgada.png') : aprovado ? require('../assets/naja/naja_orgulhosa.png') : require('../assets/naja/naja_decepcionada.png')}
            style={styles.naja}
            resizeMode="contain"
          />

          <Text style={[styles.titulo, gabaritou && styles.dourado]}>
            {gabaritou ? 'Lição gabaritada!' : aprovado ? 'Lição concluída!' : 'Vamos tentar novamente?'}
          </Text>

          <Text style={styles.texto}>Você acertou {acertos} de 5 perguntas.</Text>

          <Text style={styles.texto}>
            {aprovado ? 'Muito bem! Você pode continuar sua jornada.' : 'Acerte pelo menos 3 perguntas para avançar.'}
          </Text>

          <View style={styles.botaoFinal}>
            <Botao titulo={aprovado ? 'Voltar à Biblioteca' : 'Tentar novamente'} cor={gabaritou ? '#F4BF62' : '#348F75'} corTexto={gabaritou ? '#263D39' : '#FFFFFF'} onPress={() => aprovado ? navigation.navigate('Principal', { screen: 'Biblioteca' }) : navigation.replace('Licao', { licaoId: id })} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const acertou = resposta === pergunta.correta;

  return (
    <SafeAreaView style={styles.pagina} edges={['top', 'bottom']}>
      <View style={styles.areaVoltar}>
        <BotaoVoltar texto="Voltar à Jornada" onPress={voltar} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.progresso}>Pergunta {indice + 1} de 5</Text>

        <View style={styles.barra}>
          <View style={[styles.preenchimento, { width: `${(indice + 1) * 20}%` }]} />
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>{pergunta.enunciado}</Text>
          {!!pergunta.codigo && <Text style={styles.codigo}>{pergunta.codigo}</Text>}
        </View>

        {pergunta.alternativas.map((opcao, i) => {
          const selecionada = resposta === opcao;
          const certa = verificou && opcao === pergunta.correta;
          const errada = verificou && selecionada && !acertou;

          return (
            <TouchableOpacity key={i} disabled={verificou} onPress={() => selecionar(opcao)} style={[styles.alternativa, { backgroundColor: certa ? '#E5F5EC' : errada ? '#FCEAEC' : selecionada ? '#E5F5EC' : '#FFFFFF', borderColor: certa ? '#348F75' : errada ? '#D65C65' : selecionada ? '#348F75' : '#E5EBE5' }]}>
              <Text style={styles.alternativaTexto}>{opcao}</Text>
            </TouchableOpacity>
          );
        })}

        {verificou && (
          <>
            <NajaMensagem imagem={acertou ? require('../assets/naja/naja_feliz.png') : require('../assets/naja/naja_confusa.png')} fala={acertou ? 'Boa! Essa você acertou!' : 'Ops! Não foi dessa vez, mas seguimos aprendendo!'} />

            <View style={styles.explicacao}>
              <Text style={styles.texto}>{pergunta.explicacao}</Text>
            </View>
          </>
        )}

        <Botao titulo={salvando ? 'Salvando...' : !verificou ? 'Verificar' : indice === 4 ? 'Ver resultado' : 'Próxima pergunta'} onPress={continuar} desabilitado={salvando} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, backgroundColor: '#FFF9F1' },
  areaVoltar: { paddingHorizontal: 20, paddingTop: 6 },
  container: { padding: 20, paddingBottom: 40 },
  progresso: { fontSize: 14, fontWeight: 'bold', color: '#348F75', marginBottom: 10 },
  barra: { height: 10, borderRadius: 10, backgroundColor: '#E3E9E3', marginBottom: 25, overflow: 'hidden' },
  preenchimento: { height: '100%', backgroundColor: '#72CBA8' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, marginBottom: 20 },
  titulo: { fontSize: 22, color: '#263D39', fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  codigo: { fontSize: 16, color: '#263D39', backgroundColor: '#F1F5F1', padding: 15, borderRadius: 12 },
  alternativa: { borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 10 },
  alternativaTexto: { fontSize: 16, color: '#263D39' },
  explicacao: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 15, marginBottom: 15 },
  texto: { fontSize: 16, color: '#647873', lineHeight: 24, textAlign: 'center', marginBottom: 10 },
  resultado: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 25 },
  naja: { width: 220, height: 220, marginBottom: 15 },
  dourado: { color: '#B78A35' },
  botaoFinal: { width: '100%', marginTop: 20 }
});