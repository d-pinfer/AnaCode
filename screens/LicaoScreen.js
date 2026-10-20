import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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

  if (finalizou) {
    return (
      <View style={styles.resultado}>
        <Ionicons
          name="trophy"
          size={65}
          color={gabaritou ? '#FFD700' : '#A78BFA'}
        />

        <Text style={[
          styles.titulo,
          { color: gabaritou ? '#FFD700' : '#FFFFFF' }
        ]}>
          {gabaritou ? 'PERFEITO!' : 'Lição concluída!'}
        </Text>

        <Text style={styles.titulo}>
          {acertos} de {perguntas.length} acertos
        </Text>

        <Text style={styles.xp}>
          +{acertos * 10} XP
        </Text>

        <Botao
          titulo="Concluir"
          cor={gabaritou ? '#DAA520' : '#8B5CF6'}
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  const pergunta = perguntas[indice];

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

      <Text style={styles.titulo}>{pergunta.enunciado}</Text>
      <Text style={styles.codigo}>{pergunta.codigo}</Text>

      {pergunta.alternativas.map((alternativa) => (
        <Botao
          key={alternativa}
          titulo={alternativa}
          cor={resposta === alternativa ? '#8B5CF6' : '#353044'}
          onPress={() => {
            if (!verificou) setResposta(alternativa);
          }}
        />
      ))}

      {verificou && (
        <View style={styles.caixa}>
          <Text style={{
            color: resposta === pergunta.correta ? '#4ADE80' : '#F87171',
            fontSize: 18,
            fontWeight: 'bold',
          }}>
            {resposta === pergunta.correta
              ? 'Resposta correta!'
              : 'Resposta incorreta!'}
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
        cor={resposta === null ? '#666' : '#8B5CF6'}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  progresso: {
    color: '#C4B5FD',
    marginBottom: 10,
  },
  barra: {
    height: 10,
    backgroundColor: '#353044',
    borderRadius: 10,
    marginBottom: 25,
    overflow: 'hidden',
  },
  preenchimento: {
    height: '100%',
    backgroundColor: '#8B5CF6',
  },
  titulo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  codigo: {
    color: '#86EFAC',
    backgroundColor: '#262238',
    padding: 20,
    borderRadius: 10,
    fontSize: 16,
  },
  caixa: {
    backgroundColor: '#262238',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  explicacao: {
    color: '#fff',
    marginTop: 10,
  },
  resultado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  xp: {
    color: '#FACC15',
    fontSize: 22,
    marginBottom: 15,
  },
});
