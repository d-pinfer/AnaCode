import { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Botao from '../components/Botao';

export default function LicaoScreen({ navigation }) {
  const [indice, setIndice] = useState(0);
  const [resposta, setResposta] = useState(null);
  const [verificou, setVerificou] = useState(false);
  const [acertos, setAcertos] = useState(0);

  const perguntas = [
    {
      enunciado: 'Qual é a saída deste código?',
      codigo: 'x = 10\ny = 5\nprint(x + y)',
      alternativas: ['105', '15', 'x + y'],
      correta: '15',
      explicacao: 'O operador + soma 10 e 5, resultando em 15.',
    },
    {
      enunciado: 'Qual comando exibe uma mensagem?',
      codigo: 'nome = "Ana"',
      alternativas: ['input()', 'print()', 'int()'],
      correta: 'print()',
      explicacao: 'A função print() exibe informações na tela.',
    },
    {
      enunciado: 'Qual é o resultado?',
      codigo: 'print(4 * 3)',
      alternativas: ['7', '43', '12'],
      correta: '12',
      explicacao: 'O operador * realiza a multiplicação.',
    },
  ];

  const finalizou = indice === perguntas.length;
  const gabaritou = acertos === perguntas.length;

  function continuar() {
    if (!verificou) {
      if (resposta === null) return;

      if (resposta === perguntas[indice].correta) {
        setAcertos(acertos + 1);
      }

      setVerificou(true);
    } else {
      setIndice(indice + 1);
      setResposta(null);
      setVerificou(false);
    }
  }

  // Tela de resultado
  if (finalizou) {
    return (
      <View style={styles.resultado}>
        <Image
          source={
            gabaritou
              ? require('../assets/naja/naja_empolgada.png')
              : require('../assets/naja/naja_orgulhosa.png')
          }
          style={styles.najaResultado}
          resizeMode="contain"
        />

        <Text style={[
          styles.titulo,
          { color: gabaritou ? '#A87928' : '#263D39' }
        ]}>
          {gabaritou ? 'PERFEITO!' : 'Lição concluída!'}
        </Text>

        <Text style={styles.pontuacao}>
          {acertos} de {perguntas.length} acertos
        </Text>

        <Text style={[
          styles.xp,
          { color: gabaritou ? '#A87928' : '#348F75' }
        ]}>
          +{acertos * 10} XP
        </Text>

        <Botao
          titulo="Concluir"
          cor={gabaritou ? '#F4BF62' : '#348F75'}
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  const pergunta = perguntas[indice];
  const acertou = resposta === pergunta.correta;

  // Tela de perguntas
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.progresso}>
        Pergunta {indice + 1} de {perguntas.length}
      </Text>

      <View style={styles.barra}>
        <View
          style={[
            styles.preenchimento,
            { width: `${(indice + 1) / perguntas.length * 100}%` }
          ]}
        />
      </View>

      <View style={styles.cardPergunta}>
        <Text style={styles.titulo}>
          {pergunta.enunciado}
        </Text>

        <Text style={styles.codigo}>
          {pergunta.codigo}
        </Text>
      </View>

      {pergunta.alternativas.map((alternativa) => (
        <Botao
          key={alternativa}
          titulo={alternativa}
          cor={resposta === alternativa ? '#E5F5EC' : '#FFFFFF'}
          onPress={() => {
            if (!verificou) setResposta(alternativa);
          }}
        />
      ))}

      {verificou && (
        <View style={[
          styles.feedback,
          { backgroundColor: acertou ? '#E5F5EC' : '#FCEAEC' }
        ]}>

          <Image
            source={
              acertou
                ? require('../assets/naja/naja_feliz.png')
                : require('../assets/naja/naja_confusa.png')
            }
            style={styles.najaFeedback}
            resizeMode="contain"
          />

          <Text style={[
            styles.textoFeedback,
            { color: acertou ? '#348F75' : '#D65C65' }
          ]}>
            {acertou ? 'Resposta correta!' : 'Resposta incorreta!'}
          </Text>

          <Text style={styles.explicacao}>
            {pergunta.explicacao}
          </Text>
        </View>
      )}

      <Botao
        titulo={
          !verificou ? 'Verificar resposta'
          : indice === perguntas.length - 1 ? 'Ver resultado'
          : 'Próxima pergunta'
        }
        onPress={continuar}
        cor={resposta === null ? '#72CBA8' : '#348F75'}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#FFF9F1',
  },

  progresso: {
    color: '#348F75',
    fontSize: 14,
    marginBottom: 10,
  },

  barra: {
    height: 10,
    backgroundColor: '#E3E9E3',
    borderRadius: 12,
    marginBottom: 25,
    overflow: 'hidden',
  },

  preenchimento: {
    height: '100%',
    backgroundColor: '#72CBA8',
  },

  cardPergunta: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 10,
  },

  titulo: {
    color: '#263D39',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  codigo: {
    color: '#263D39',
    backgroundColor: '#F1F5F1',
    padding: 20,
    borderRadius: 14,
    fontSize: 16,
  },

  feedback: {
    padding: 15,
    borderRadius: 14,
    marginTop: 20,
    alignItems: 'center',
  },

  najaFeedback: {
    width: 110,
    height: 110,
    marginBottom: 10,
  },

  textoFeedback: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  explicacao: {
    color: '#263D39',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },

  resultado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF9F1',
  },

  najaResultado: {
    width: 200,
    height: 200,
    marginBottom: 15,
  },

  pontuacao: {
    color: '#263D39',
    fontSize: 20,
    marginBottom: 10,
  },

  xp: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
