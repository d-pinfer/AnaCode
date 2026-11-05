import { useState } from 'react';
import {
  View, Text, Image, ScrollView, StyleSheet
} from 'react-native';

import Botao from '../components/Botao';
import firebase from '../config/config';

import {
  aula1, aula2, aula3, aula4, aula5, sortearQuestoes
} from '../data/questoes';

export default function LicaoScreen({ navigation, route }) {
  const id = route.params?.licaoId || 1;

  const [perguntas] = useState(() => {
    const aulas = {
      1: aula1,
      2: aula2,
      3: aula3,
      4: aula4,
      5: aula5
    };

    return sortearQuestoes(aulas[id] || []);
  });

  const [indice, setIndice] = useState(0);
  const [resposta, setResposta] = useState(null);
  const [verificou, setVerificou] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const finalizou = indice === perguntas.length;
  const gabaritou = acertos === 5;
  const aprovado = acertos >= 3;

  async function salvarResultado() {
    const usuario = firebase.auth().currentUser;

    if (!usuario) {
      setErro('Entre na sua conta para salvar o resultado.');
      return;
    }

    setSalvando(true);
    setErro('');

    try {
      const referencia = firebase.database()
        .ref('usuarios/' + usuario.uid);

      const perfil = await referencia.once('value');

      if (!perfil.exists()) {
        setErro('Complete seu perfil antes de continuar.');
        setSalvando(false);
        return;
      }

      const resultado = await referencia.transaction((dados) => {
        if (!dados) return;

        if (!dados.licoes) dados.licoes = {};
        if (!dados.recordes) dados.recordes = {};

        const anterior = dados.recordes[id] || 0;
        const melhor = Math.max(anterior, acertos);

        dados.recordes[id] = melhor;

        if (melhor === 5) {
          dados.licoes[id] = 'perfeita';
        } else if (melhor >= 3) {
          dados.licoes[id] = 'concluida';
        } else {
          dados.licoes[id] = 'disponivel';
        }

        const xpAnterior = anterior >= 3 ? anterior * 10 : 0;
        const xpNovo = melhor >= 3 ? melhor * 10 : 0;

        dados.xp = (dados.xp || 0) + xpNovo - xpAnterior;
        dados.nivel = Math.floor(dados.xp / 100) + 1;

        return dados;
      });

      if (!resultado.committed) {
        throw new Error('Resultado não salvo');
      }

      setIndice(perguntas.length);
    } catch (e) {
      setErro('Não foi possível salvar. Tente novamente.');
      console.log('Erro Firebase:', e);
    }

    setSalvando(false);
  }

  async function continuar() {
    if (salvando) return;

    if (!verificou) {
      if (resposta === null) return;

      if (resposta === perguntas[indice].correta) {
        setAcertos(acertos + 1);
      }

      setVerificou(true);
    } else {
      if (indice === perguntas.length - 1) {
        await salvarResultado();
      } else {
        setIndice(indice + 1);
        setResposta(null);
        setVerificou(false);
      }
    }
  }

  // Aula ainda sem questões cadastradas
  if (perguntas.length === 0) {
    return (
      <View style={styles.resultado}>
        <Image
          source={require('../assets/naja/naja_professora.png')}
          style={styles.najaResultado}
          resizeMode="contain"
        />

        <Text style={styles.titulo}>
          Aula em preparação!
        </Text>

        <Text style={styles.texto}>
          A Naja ainda está preparando estes exercícios.
        </Text>

        <Botao
          titulo="Voltar à Jornada"
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  // Resultado final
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
          style={styles.najaResultado}
          resizeMode="contain"
        />

        <Text style={[
          styles.titulo,
          {
            color: gabaritou ? '#A87928'
              : aprovado ? '#348F75' : '#D65C65'
          }
        ]}>
          {gabaritou ? 'PERFEITO!'
            : aprovado ? 'Lição concluída!'
            : 'Quase lá!'}
        </Text>

        <Text style={styles.pontuacao}>
          {acertos} de {perguntas.length} acertos
        </Text>

        <Text style={styles.texto}>
          {aprovado
            ? 'Você desbloqueou a próxima lição!'
            : 'Acerte pelo menos 3 questões para avançar.'}
        </Text>

        <Text style={styles.xp}>
          {aprovado ? 'Resultado aprovado!' : 'Continue praticando!'}
        </Text>

        <Botao
          titulo={aprovado ? 'Voltar à Jornada' : 'Tentar novamente'}
          cor={gabaritou ? '#F4BF62' : '#348F75'}
          onPress={() => {
            if (aprovado) {
              navigation.goBack();
            } else {
              navigation.replace('Licao', { licaoId: id });
            }
          }}
        />
      </View>
    );
  }

  const pergunta = perguntas[indice];
  const acertou = resposta === pergunta.correta;

  const falasAcerto = [
    'Boa! Eu sabia que você conseguiria!',
    'Isso! Até minhas escamas ficaram arrepiadas!',
    'Corretíssimo! Minha aluna favorita... ou aluno!',
    'Mandou bem! Anotei isso no meu caderninho imaginário.',
    'Excelente! A Naja aprova!'
  ];

  const falasErro = [
    'Ops! Essa escapou. Vamos aprender com ela!',
    'Quase! Até eu confundo isso às vezes...',
    'Hmm... não foi dessa vez, mas seguimos!',
    'Errou! Mas descobrir o porquê é parte da missão.',
    'Essa foi traiçoeira. Eu desconfiei desde o começo!'
  ];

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
            { width: `${((indice + 1) / perguntas.length) * 100}%` }
          ]}
        />
      </View>

      <View style={styles.cardPergunta}>
        <Text style={styles.titulo}>
          {pergunta.enunciado}
        </Text>

        {!!pergunta.codigo && (
          <Text style={styles.codigo}>
            {pergunta.codigo}
          </Text>
        )}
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
          {
            backgroundColor: acertou ? '#E5F5EC' : '#FCEAEC'
          }
        ]}>
          <Image
            source={
              acertou
                ? indice % 2 === 0
                  ? require('../assets/naja/naja_feliz.png')
                  : require('../assets/naja/naja_chocada.png')
                : indice % 2 === 0
                  ? require('../assets/naja/naja_confusa.png')
                  : require('../assets/naja/naja_desconfiada.png')
            }
            style={styles.najaFeedback}
            resizeMode="contain"
          />

          <Text style={[
            styles.textoFeedback,
            { color: acertou ? '#348F75' : '#D65C65' }
          ]}>
            {acertou
              ? falasAcerto[indice % falasAcerto.length]
              : falasErro[indice % falasErro.length]}
          </Text>

          <Text style={styles.explicacao}>
            {pergunta.explicacao}
          </Text>
        </View>
      )}

      {erro !== '' && (
        <Text style={styles.erro}>{erro}</Text>
      )}

      <Botao
        titulo={
          salvando ? 'Salvando...'
            : !verificou ? 'Verificar resposta'
            : indice === perguntas.length - 1
              ? 'Ver resultado'
              : 'Próxima pergunta'
        }
        onPress={continuar}
        cor={resposta === null || salvando ? '#72CBA8' : '#348F75'}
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
    marginBottom: 15,
    textAlign: 'center',
  },
  codigo: {
    backgroundColor: '#F1F5F1',
    color: '#263D39',
    padding: 15,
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
  erro: {
    color: '#D65C65',
    backgroundColor: '#FCEAEC',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    textAlign: 'center',
  },
  resultado: {
    flex: 1,
    backgroundColor: '#FFF9F1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  najaResultado: {
    width: 200,
    height: 200,
    marginBottom: 15,
  },
  pontuacao: {
    color: '#263D39',
    fontSize: 22,
    marginBottom: 15,
  },
  texto: {
    color: '#647873',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
  xp: {
    color: '#348F75',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
