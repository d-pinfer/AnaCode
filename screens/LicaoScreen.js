import { useState, useRef } from 'react'; 
import {
  View, Text, ScrollView, Image,
  TouchableOpacity, StyleSheet, Alert, Platform
} from 'react-native';

import firebase from '../config/config';

import Botao from '../components/Botao';
import NajaMensagem from '../components/NajaMensagem';

import {
  aula1, aula2, aula3, aula4, aula5, sortearQuestoes
} from '../data/questoes';

export default function LicaoScreen({ navigation, route }) {
  const id = route.params?.licaoId || 1;

  const aulas = [aula1, aula2, aula3, aula4, aula5];

  const [perguntas] = useState(() =>
    sortearQuestoes(aulas[id - 1] || [])
  );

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

  // Salvar resultado no Firebase
  async function salvar() {
    if (bloqueio.current) return;

    bloqueio.current = true;
    setSalvando(true);

    try {
      const usuario = firebase.auth().currentUser;

      if (!usuario) {
        throw new Error('Usuário desconectado.');
      }

      const ref = firebase.database()
        .ref('usuarios/' + usuario.uid);

      const resultado = await ref.transaction(dados => {

        // Cria um perfil básico se ele não existir.
        // Os dados existentes nunca são substituídos.
        if (!dados) {
          dados = {
            nome: usuario.displayName || 'Programador',
            email: usuario.email || '',
            xp: 0,
            nivel: 1
          };
        }

        dados.licoes = dados.licoes || {};
        dados.recordes = dados.recordes || {};
        dados.estatisticas = dados.estatisticas || {};
        dados.conquistas = dados.conquistas || {};
        dados.historico = dados.historico || {};

        const e = dados.estatisticas;
        const c = dados.conquistas;

        const h = dados.historico[id] || {
          reprovacoes: 0
        };

        // Recupera o melhor resultado anterior.
        const statusAnterior = dados.licoes[id];

        let anterior = Number(dados.recordes[id]) || 0;

        if (statusAnterior === 'perfeita') {
          anterior = Math.max(anterior, 5);
        } else if (statusAnterior === 'concluida') {
          anterior = Math.max(anterior, 3);
        }

        // Nunca diminui o recorde.
        const melhor = Math.max(anterior, acertos);

        // Estatísticas gerais.
        e.acertos = (Number(e.acertos) || 0) + acertos;
        e.erros = (Number(e.erros) || 0) + (5 - acertos);

        // Conquistas.
        if (acertos === 3) {
          c.porUmTriz = true;
        }

        if (acertos === 0) {
          c.proposito = true;
        }

        if (aprovado && h.reprovacoes > 0) {
          c.persistencia = true;
        }

        if (acertos === 5 && anterior >= 3 && anterior < 5) {
          c.perfeccionista = true;
        }

        // Histórico de tentativas.
        if (!aprovado) {
          h.reprovacoes = (h.reprovacoes || 0) + 1;
        }

        dados.historico[id] = h;

        // Salva o recorde.
        dados.recordes[id] = melhor;

        // Preserva o status anterior.
        if (melhor === 5) {
          dados.licoes[id] = 'perfeita';
        } else if (melhor >= 3) {
          dados.licoes[id] = 'concluida';
        }

        // Calcula somente a diferença de XP.
        const xpAnterior = anterior >= 3 ? anterior * 10 : 0;
        const xpNovo = melhor >= 3 ? melhor * 10 : 0;

        dados.xp = Math.max(
          0,
          (Number(dados.xp) || 0) + xpNovo - xpAnterior
        );

        dados.nivel = Math.floor(dados.xp / 100) + 1;

        return dados;
      });

      if (!resultado.committed) {
        throw new Error('O Firebase não confirmou a gravação.');
      }

      setFinalizou(true);

    } catch (erro) {
      console.log('ERRO AO SALVAR LIÇÃO:', erro);

      const mensagem = erro.message || 'Erro desconhecido.';

      if (Platform.OS === 'web') {
        window.alert('Erro ao salvar lição: ' + mensagem);
      } else {
        Alert.alert('Erro ao salvar lição', mensagem);
      }

    } finally {
      bloqueio.current = false;
      setSalvando(false);
    }
  }

  // Avançar pelas perguntas.
  function continuar() {
    if (salvando || bloqueio.current) return;

    if (!verificou) {
      if (resposta === null) {
        Alert.alert('Atenção', 'Selecione uma alternativa!');
        return;
      }

      setResultados([
        ...resultados,
        resposta === pergunta.correta
      ]);

      setVerificou(true);
      return;
    }

    if (indice === perguntas.length - 1) {
      salvar();
    } else {
      setIndice(indice + 1);
      setResposta(null);
      setVerificou(false);
    }
  }

  // Verifica se existem cinco perguntas.
  if (perguntas.length !== 5) {
    return (
      <View style={styles.resultado}>
        <Text style={styles.titulo}>
          Lição indisponível.
        </Text>

        <Botao
          titulo="Voltar"
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  // Tela de resultado.
  if (finalizou) {
    return (
      <View style={styles.resultado}>
        <Image
          source={
            gabaritou
              ? require('../assets/naja/naja_empolgada.png')
              : aprovado
                ? require('../assets/naja/naja_orgulhosa.png')
                : require('../assets/naja/naja_decepcionada.png')
          }
          style={styles.najaFinal}
          resizeMode="contain"
        />

        <Text style={[
          styles.titulo,
          { color: gabaritou ? '#B78A35' : '#263D39' }
        ]}>
          {gabaritou
            ? 'Lição gabaritada!'
            : aprovado
              ? 'Lição concluída!'
              : 'Vamos tentar novamente?'}
        </Text>

        <Text style={styles.texto}>
          Você acertou {acertos} de 5 perguntas.
        </Text>

        <Text style={styles.texto}>
          {aprovado
            ? 'Muito bem! Você pode continuar sua jornada.'
            : 'Acerte pelo menos 3 perguntas para avançar.'}
        </Text>

        <View style={styles.botaoFinal}>
          <Botao
            titulo={aprovado ? 'Voltar à Jornada' : 'Tentar novamente'}
            cor={gabaritou ? '#F4BF62' : '#348F75'}
            corTexto={gabaritou ? '#263D39' : '#FFFFFF'}
            onPress={() => {
              if (aprovado) {
                navigation.goBack();
              } else {
                navigation.replace('Licao', { licaoId: id });
              }
            }}
          />
        </View>
      </View>
    );
  }

  const acertou = resposta === pergunta.correta;

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.progresso}>
        Pergunta {indice + 1} de 5
      </Text>

      <View style={styles.barra}>
        <View
          style={[
            styles.preenchimento,
            { width: `${(indice + 1) * 20}%` }
          ]}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.titulo}>
          {pergunta.enunciado}
        </Text>

        {!!pergunta.codigo && (
          <Text style={styles.codigo}>
            {pergunta.codigo}
          </Text>
        )}
      </View>

      {pergunta.alternativas.map((alternativa, i) => {
        const selecionada = resposta === alternativa;

        let fundo = selecionada ? '#E5F5EC' : '#FFFFFF';
        let borda = selecionada ? '#348F75' : '#E5EBE5';

        if (verificou && alternativa === pergunta.correta) {
          fundo = '#E5F5EC';
          borda = '#348F75';
        }

        if (verificou && selecionada && !acertou) {
          fundo = '#FCEAEC';
          borda = '#D65C65';
        }

        return (
          <TouchableOpacity
            key={i}
            style={[
              styles.alternativa,
              { backgroundColor: fundo, borderColor: borda }
            ]}
            disabled={verificou}
            onPress={() => setResposta(alternativa)}
          >
            <Text style={styles.alternativaTexto}>
              {alternativa}
            </Text>
          </TouchableOpacity>
        );
      })}

      {verificou && (
        <NajaMensagem
          imagem={
            acertou
              ? require('../assets/naja/naja_feliz.png')
              : require('../assets/naja/naja_confusa.png')
          }
          fala={
            acertou
              ? 'Boa! Essa você acertou!'
              : 'Ops! Não foi dessa vez, mas seguimos aprendendo!'
          }
        />
      )}

      {verificou && (
        <View style={styles.explicacao}>
          <Text style={styles.texto}>
            {pergunta.explicacao}
          </Text>
        </View>
      )}

      <Botao
        titulo={
          salvando
            ? 'Salvando...'
            : !verificou
              ? 'Verificar'
              : indice === 4
                ? 'Ver resultado'
                : 'Próxima pergunta'
        }
        onPress={continuar}
        desabilitado={salvando}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FFF9F1'
  },
  container: {
    padding: 20,
    paddingBottom: 40
  },
  progresso: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#348F75',
    marginBottom: 10
  },
  barra: {
    height: 10,
    borderRadius: 10,
    backgroundColor: '#E3E9E3',
    marginBottom: 25,
    overflow: 'hidden'
  },
  preenchimento: {
    height: '100%',
    backgroundColor: '#72CBA8'
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20
  },
  titulo: {
    fontSize: 22,
    color: '#263D39',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12
  },
  codigo: {
    fontSize: 16,
    color: '#263D39',
    backgroundColor: '#F1F5F1',
    padding: 15,
    borderRadius: 12
  },
  alternativa: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10
  },
  alternativaTexto: {
    fontSize: 16,
    color: '#263D39'
  },
  explicacao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 15,
    marginBottom: 15
  },
  texto: {
    fontSize: 16,
    color: '#647873',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 10
  },
  resultado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backgroundColor: '#FFF9F1'
  },
  najaFinal: {
    width: 220,
    height: 220,
    marginBottom: 15
  },
  botaoFinal: {
    width: '100%',
    marginTop: 20
  }
});