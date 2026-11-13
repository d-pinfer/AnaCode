import { useState, useEffect } from 'react';

import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import firebase from '../config/config';
import NajaMensagem from '../components/NajaMensagem';
import { aulas } from '../data/aulas';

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

    const ref = firebase.database()
      .ref('usuarios/' + usuario.uid + '/licoes');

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

  function desbloqueada(id) {
    if (id === 1) return true;

    const anterior = licoes[id - 1];

    return anterior === 'concluida' ||
           anterior === 'perfeita';
  }

  function abrirAula(aula) {
    if (desbloqueada(aula.id)) {
      setAulaAberta(aula);
    }
  }

  function irParaLicao() {
    if (!aulaAberta) return;

    navigation.getParent()?.navigate('Licao', {
      licaoId: aulaAberta.id
    });
  }

  // Mensagens diferentes para cada portfólio.
  function falaDaNaja(id) {
    const falas = {
      1: 'Começando do zero? Perfeito! Até a maior programadora cobra começou com um print()!',
      2: 'Variáveis são como potinhos para guardar informações. Eu guardaria meus lanchinhos também!',
      3: 'Hora da matemática! Prometo que nenhum número será mordido durante a explicação.',
      4: 'Hoje nossos programas vão aprender a conversar. Finalmente alguém para ouvir minhas teorias!',
      5: 'Você chegou ao desafio final! Estou orgulhosa... e um pouquinho emocionada. Só um pouquinho!'
    };

    return falas[id] || 'Vamos aprender alguma coisa nova?';
  }

  // Lista de portfólios.
  if (!aulaAberta) {
    return (
      <ScrollView
        style={styles.tela}
        contentContainerStyle={styles.container}
      >
        <Text style={styles.titulo}>Biblioteca</Text>

        <Text style={styles.subtitulo}>
          Seu cantinho de conhecimento!
        </Text>

        <NajaMensagem
          imagem={require('../assets/naja/naja_feliz.png')}
          fala="Bem-vindo à minha biblioteca! Aqui eu ensino a teoria e você pratica na Jornada. Combinado?"
        />

        <Text style={styles.secao}>
          Portfólios de estudo
        </Text>

        {carregando ? (
          <ActivityIndicator
            size="large"
            color="#348F75"
          />
        ) : (
          aulas.map(aula => {
            const liberada = desbloqueada(aula.id);
            const status = licoes[aula.id];

            return (
              <TouchableOpacity
                key={aula.id}
                style={[
                  styles.card,
                  !liberada && styles.cardBloqueado
                ]}
                onPress={() => abrirAula(aula)}
                disabled={!liberada}
              >
                <View style={[
                  styles.iconeCard,
                  !liberada && styles.iconeBloqueado
                ]}>
                  <Ionicons
                    name={liberada
                      ? 'book-outline'
                      : 'lock-closed-outline'}
                    size={26}
                    color={liberada
                      ? '#348F75'
                      : '#919191'}
                  />
                </View>

                <View style={styles.cardInfo}>
                  <Text style={styles.numero}>
                    PORTFÓLIO {aula.id}
                  </Text>

                  <Text style={[
                    styles.cardTitulo,
                    !liberada && styles.textoBloqueado
                  ]}>
                    {aula.titulo}
                  </Text>

                  <Text style={styles.cardDescricao}>
                    {aula.descricao}
                  </Text>

                  <Text style={[
                    styles.status,
                    {
                      color: !liberada
                        ? '#919191'
                        : status === 'perfeita'
                          ? '#B78A35'
                          : '#348F75'
                    }
                  ]}>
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
                  <Ionicons
                    name="chevron-forward"
                    size={22}
                    color="#348F75"
                  />
                )}
              </TouchableOpacity>
            );
          })
        )}

      </ScrollView>
    );
  }

  // Leitura de um portfólio.
  return (
    <ScrollView
      key={aulaAberta.id}
      style={styles.tela}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={styles.voltar}
        onPress={() => setAulaAberta(null)}
      >
        <Ionicons
          name="arrow-back"
          size={20}
          color="#D65C65"
        />

        <Text style={styles.voltarTexto}>
          Voltar à Biblioteca
        </Text>
      </TouchableOpacity>

      <View style={styles.cabecalho}>
        <Text style={styles.numero}>
          PORTFÓLIO {aulaAberta.id}
        </Text>

        <Text style={styles.tituloAula}>
          {aulaAberta.titulo}
        </Text>

        <Text style={styles.descricaoAula}>
          {aulaAberta.descricao}
        </Text>
      </View>

      <NajaMensagem
        imagem={require('../assets/naja/naja_feliz.png')}
        fala={falaDaNaja(aulaAberta.id)}
      />

      <View style={styles.introducaoCard}>
        <Text style={styles.introducao}>
          {aulaAberta.introducao}
        </Text>
      </View>

      {aulaAberta.topicos.map((topico, index) => (
        <View key={index} style={styles.topico}>
          <View style={styles.topicoCabecalho}>
            <View style={styles.numeroTopico}>
              <Text style={styles.numeroTopicoTexto}>
                {index + 1}
              </Text>
            </View>

            <Text style={styles.topicoTitulo}>
              {topico.titulo}
            </Text>
          </View>

          <Text style={styles.topicoTexto}>
            {topico.texto}
          </Text>

          {!!topico.codigo && (
            <View style={styles.codigo}>
              <Text style={styles.codigoLabel}>
                CÓDIGO PYTHON
              </Text>

              <Text style={styles.codigoTexto}>
                {topico.codigo}
              </Text>
            </View>
          )}

          {!!topico.saida && (
            <View style={styles.saida}>
              <Text style={styles.saidaLabel}>
                RESULTADO
              </Text>

              <Text style={styles.saidaTexto}>
                {topico.saida}
              </Text>
            </View>
          )}

          {!!topico.dica && (
            <View style={styles.dica}>
              <Ionicons
                name="bulb-outline"
                size={21}
                color="#B78A35"
              />

              <Text style={styles.dicaTexto}>
                {topico.dica}
              </Text>
            </View>
          )}
        </View>
      ))}

      <NajaMensagem
        imagem={require('../assets/naja/naja_orgulhosa.png')}
        fala="Muito bem! Sobreviveu à explicação inteira! Agora vamos revisar os pontos mais importantes."
      />

      <View style={styles.resumo}>
        <Text style={styles.resumoTitulo}>
          Resumo da aula
        </Text>

        {aulaAberta.resumo.map((item, index) => (
          <View key={index} style={styles.resumoItem}>
            <Ionicons
              name="checkmark-circle"
              size={19}
              color="#348F75"
            />

            <Text style={styles.resumoTexto}>
              {item}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.final}>
        <Ionicons
          name="school-outline"
          size={34}
          color="#348F75"
        />

        <Text style={styles.finalTexto}>
          {aulaAberta.dicaFinal}
        </Text>

        <TouchableOpacity
          style={styles.botaoAtividade}
          onPress={irParaLicao}
        >
          <Text style={styles.botaoAtividadeTexto}>
            Ir para atividade
          </Text>

          <Ionicons
            name="arrow-forward"
            size={20}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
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
    paddingBottom: 45
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263D39'
  },
  subtitulo: {
    fontSize: 14,
    color: '#647873',
    marginTop: 5,
    marginBottom: 20
  },
  secao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263D39',
    marginBottom: 15
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5EBE5',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  cardBloqueado: {
    opacity: 0.65
  },
  iconeCard: {
    width: 53,
    height: 53,
    backgroundColor: '#E5F5EC',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconeBloqueado: {
    backgroundColor: '#EDEDED'
  },
  cardInfo: {
    flex: 1
  },
  numero: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#348F75',
    marginBottom: 5
  },
  cardTitulo: {
    color: '#263D39',
    fontWeight: 'bold',
    fontSize: 17
  },
  textoBloqueado: {
    color: '#919191'
  },
  cardDescricao: {
    fontSize: 13,
    color: '#647873',
    marginTop: 4
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 10
  },
  voltar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20
  },
  voltarTexto: {
    color: '#D65C65',
    fontWeight: 'bold',
    fontSize: 15
  },
  cabecalho: {
    marginBottom: 18
  },
  tituloAula: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263D39',
    marginBottom: 5
  },
  descricaoAula: {
    color: '#647873',
    fontSize: 15
  },
  introducaoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginTop: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5EBE5'
  },
  introducao: {
    fontSize: 15,
    color: '#263D39',
    lineHeight: 24
  },
  topico: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5EBE5'
  },
  topicoCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15
  },
  numeroTopico: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E5F5EC',
    alignItems: 'center',
    justifyContent: 'center'
  },
  numeroTopicoTexto: {
    color: '#348F75',
    fontWeight: 'bold'
  },
  topicoTitulo: {
    color: '#263D39',
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1
  },
  topicoTexto: {
    fontSize: 15,
    lineHeight: 24,
    color: '#647873'
  },
  codigo: {
    backgroundColor: '#263D39',
    borderRadius: 12,
    padding: 15,
    marginTop: 15
  },
  codigoLabel: {
    color: '#72CBA8',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 10
  },
  codigoTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 22,
    fontFamily: 'monospace'
  },
  saida: {
    backgroundColor: '#F1F5F1',
    borderRadius: 12,
    padding: 15,
    marginTop: 10
  },
  saidaLabel: {
    color: '#348F75',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 8
  },
  saidaTexto: {
    color: '#263D39',
    fontSize: 14,
    lineHeight: 22,
    fontFamily: 'monospace'
  },
  dica: {
    backgroundColor: '#FFF5DF',
    borderRadius: 12,
    padding: 14,
    marginTop: 15,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start'
  },
  dicaTexto: {
    color: '#785B27',
    fontSize: 13,
    lineHeight: 21,
    flex: 1
  },
  resumo: {
    backgroundColor: '#E5F5EC',
    borderRadius: 18,
    padding: 20,
    marginTop: 20,
    marginBottom: 20
  },
  resumoTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263D39',
    marginBottom: 15
  },
  resumoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12
  },
  resumoTexto: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: '#263D39'
  },
  final: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center'
  },
  finalTexto: {
    textAlign: 'center',
    color: '#263D39',
    fontSize: 15,
    lineHeight: 23,
    marginVertical: 15
  },
  botaoAtividade: {
    backgroundColor: '#348F75',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    width: '100%'
  },
  botaoAtividadeTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  }
});
