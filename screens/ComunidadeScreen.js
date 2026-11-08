import { useState, useEffect } from 'react';

import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert, ActivityIndicator, Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import firebase from '../config/config';

export default function ComunidadeScreen() {
  const [publicacoes, setPublicacoes] = useState([]);
  const [nome, setNome] = useState('Programador');
  const [titulo, setTitulo] = useState('');
  const [texto, setTexto] = useState('');
  const [criando, setCriando] = useState(false);
  const [editando, setEditando] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const [carregando, setCarregando] = useState(true);

  // Comentários
  const [aberto, setAberto] = useState(null);
  const [comentario, setComentario] = useState('');
  const [enviando, setEnviando] = useState(false);

  const usuario = firebase.auth().currentUser;

  useEffect(() => {
    if (!usuario) return;

    const refPerfil = firebase.database()
      .ref('usuarios/' + usuario.uid + '/nome');

    const refPublicacoes = firebase.database()
      .ref('comunidade/publicacoes');

    function atualizarNome(snapshot) {
      setNome(snapshot.val() || 'Programador');
    }

    function atualizarPublicacoes(snapshot) {
      const dados = snapshot.val() || {};

      const lista = Object.keys(dados).map(id => ({
        id,
        ...dados[id]
      }));

      lista.sort((a, b) => (b.data || 0) - (a.data || 0));

      setPublicacoes(lista);
      setCarregando(false);
    }

    refPerfil.on('value', atualizarNome);

    refPublicacoes.on('value', atualizarPublicacoes, erro => {
      console.log(erro);
      setCarregando(false);
      Alert.alert('Erro', 'Não foi possível carregar as publicações.');
    });

    return () => {
      refPerfil.off('value', atualizarNome);
      refPublicacoes.off('value', atualizarPublicacoes);
    };
  }, []);

  function cancelar() {
    setTitulo('');
    setTexto('');
    setCriando(false);
    setEditando(null);
  }

  function novaPublicacao() {
    if (criando) {
      cancelar();
    } else {
      setTitulo('');
      setTexto('');
      setEditando(null);
      setCriando(true);
    }
  }

  function editar(post) {
    setTitulo(post.titulo);
    setTexto(post.texto);
    setEditando(post.id);
    setCriando(true);
  }

  async function salvar() {
    if (!titulo.trim() || !texto.trim()) {
      Alert.alert('Atenção', 'Preencha o título e a descrição.');
      return;
    }

    if (!usuario || salvando) return;

    setSalvando(true);

    try {
      const ref = firebase.database()
        .ref('comunidade/publicacoes');

      if (editando) {
        await ref.child(editando).update({
          titulo: titulo.trim(),
          texto: texto.trim()
        });
      } else {
        await ref.push({
          autorId: usuario.uid,
          autorNome: nome,
          titulo: titulo.trim(),
          texto: texto.trim(),
          data: firebase.database.ServerValue.TIMESTAMP
        });
      }

      cancelar();

      if (Platform.OS !== 'web') {
        Alert.alert('Pronto!', 'Publicação salva!');
      }
    } catch (erro) {
      console.log(erro);
      Alert.alert('Erro', 'Não foi possível salvar a publicação.');
    }

    setSalvando(false);
  }

  async function excluirPublicacao(id) {
    try {
      await firebase.database()
        .ref('comunidade/publicacoes/' + id)
        .remove();

      if (editando === id) cancelar();
      if (aberto === id) setAberto(null);

      if (Platform.OS !== 'web') {
        Alert.alert('Pronto!', 'Publicação excluída.');
      }
    } catch (erro) {
      console.log(erro);
      Alert.alert('Erro', 'Não foi possível excluir.');
    }
  }

  function excluir(id) {
    if (Platform.OS === 'web') {
      if (window.confirm('Excluir esta publicação e seus comentários?')) {
        excluirPublicacao(id);
      }
    } else {
      Alert.alert(
        'Excluir publicação',
        'Excluir esta publicação e todos os comentários?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: () => excluirPublicacao(id)
          }
        ]
      );
    }
  }

  function abrirComentarios(id) {
    if (aberto === id) {
      setAberto(null);
    } else {
      setAberto(id);
    }

    setComentario('');
  }

  async function enviarComentario(id) {
    if (!comentario.trim() || !usuario || enviando) return;

    setEnviando(true);

    try {
      await firebase.database()
        .ref('comunidade/publicacoes/' + id + '/comentarios')
        .push({
          autorId: usuario.uid,
          autorNome: nome,
          texto: comentario.trim(),
          data: firebase.database.ServerValue.TIMESTAMP
        });

      setComentario('');
    } catch (erro) {
      console.log(erro);
      Alert.alert('Erro', 'Não foi possível enviar o comentário.');
    }

    setEnviando(false);
  }

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>Comunidade</Text>

      <Text style={styles.subtitulo}>
        Aprender é melhor quando estamos juntos!
      </Text>

      <View style={styles.destaque}>
        <Text style={styles.destaqueTitulo}>
          Tem alguma dúvida?
        </Text>

        <Text style={styles.destaqueTexto}>
          Compartilhe sua pergunta com outros estudantes!
        </Text>

        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={novaPublicacao}
        >
          <Ionicons
            name={criando ? 'close' : 'add'}
            size={20}
            color="#348F75"
          />

          <Text style={styles.botaoNovoTexto}>
            {criando ? 'Cancelar' : 'Nova publicação'}
          </Text>
        </TouchableOpacity>
      </View>

      {criando && (
        <View style={styles.formulario}>
          <Text style={styles.secao}>
            {editando ? 'Editar dúvida' : 'Nova dúvida'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Título da sua dúvida"
            placeholderTextColor="#647873"
            value={titulo}
            onChangeText={setTitulo}
            maxLength={100}
          />

          <TextInput
            style={[styles.input, styles.inputGrande]}
            placeholder="Explique sua dúvida..."
            placeholderTextColor="#647873"
            value={texto}
            onChangeText={setTexto}
            maxLength={1000}
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.botaoPublicar}
            onPress={salvar}
            disabled={salvando}
          >
            <Text style={styles.botaoPublicarTexto}>
              {salvando
                ? 'Salvando...'
                : editando ? 'Salvar alterações' : 'Publicar dúvida'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.secao}>Publicações recentes</Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#348F75" />
      ) : publicacoes.length === 0 ? (
        <View style={styles.vazio}>
          <Ionicons
            name="chatbubbles-outline"
            size={42}
            color="#72CBA8"
          />

          <Text style={styles.vazioTitulo}>
            Nenhuma publicação ainda!
          </Text>

          <Text style={styles.subtitulo}>
            Seja o primeiro a compartilhar uma dúvida.
          </Text>
        </View>
      ) : (
        publicacoes.map(post => {
          const comentarios = Object.keys(post.comentarios || {})
            .map(id => ({ id, ...post.comentarios[id] }))
            .sort((a, b) => (a.data || 0) - (b.data || 0));

          return (
            <View key={post.id} style={styles.card}>
              <View style={styles.autor}>
                <View style={styles.avatar}>
                  <Ionicons
                    name="person"
                    size={19}
                    color="#348F75"
                  />
                </View>

                <Text style={styles.autorNome}>
                  {post.autorNome}
                </Text>

                {post.autorId === usuario?.uid && (
                  <View style={styles.acoes}>
                    <TouchableOpacity
                      onPress={() => editar(post)}
                      style={styles.acao}
                    >
                      <Ionicons
                        name="create-outline"
                        size={21}
                        color="#348F75"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => excluir(post.id)}
                      style={styles.acao}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={21}
                        color="#D65C65"
                      />
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <Text style={styles.postTitulo}>
                {post.titulo}
              </Text>

              <Text style={styles.postTexto}>
                {post.texto}
              </Text>

              <Text style={styles.data}>
                {post.data
                  ? new Date(post.data).toLocaleDateString('pt-BR')
                  : 'Agora'}
              </Text>

              <TouchableOpacity
                style={styles.botaoResponder}
                onPress={() => abrirComentarios(post.id)}
              >
                <Ionicons
                  name="chatbubble-outline"
                  size={20}
                  color="#348F75"
                />

                <Text style={styles.responderTexto}>
                  {aberto === post.id ? 'Ocultar' : 'Responder'}
                  {' · '}{comentarios.length}
                  {comentarios.length === 1 ? ' comentário' : ' comentários'}
                </Text>
              </TouchableOpacity>

              {aberto === post.id && (
                <View style={styles.areaComentarios}>
                  {comentarios.length === 0 ? (
                    <Text style={styles.semComentarios}>
                      Ainda não há comentários. Seja o primeiro!
                    </Text>
                  ) : (
                    comentarios.map(item => (
                      <View key={item.id} style={styles.comentario}>
                        <View style={styles.avatarPequeno}>
                          <Ionicons
                            name="person"
                            size={15}
                            color="#348F75"
                          />
                        </View>

                        <View style={styles.comentarioInfo}>
                          <Text style={styles.comentarioAutor}>
                            {item.autorNome}
                          </Text>

                          <Text style={styles.comentarioTexto}>
                            {item.texto}
                          </Text>

                          <Text style={styles.data}>
                            {item.data
                              ? new Date(item.data).toLocaleDateString('pt-BR')
                              : 'Agora'}
                          </Text>
                        </View>
                      </View>
                    ))
                  )}

                  <View style={styles.linhaResposta}>
                    <TextInput
                      style={styles.inputComentario}
                      placeholder="Escreva um comentário..."
                      placeholderTextColor="#647873"
                      value={comentario}
                      onChangeText={setComentario}
                      maxLength={500}
                      multiline
                    />

                    <TouchableOpacity
                      style={styles.enviar}
                      disabled={enviando || !comentario.trim()}
                      onPress={() => enviarComentario(post.id)}
                    >
                      <Ionicons
                        name="send"
                        size={20}
                        color="#FFFFFF"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          );
        })
      )}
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
  destaque: {
    backgroundColor: '#348F75',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25
  },
  destaqueTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },
  destaqueTexto: {
    color: '#FFFFFF',
    marginVertical: 10,
    lineHeight: 21
  },
  botaoNovo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 13,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 5
  },
  botaoNovoTexto: {
    color: '#348F75',
    fontWeight: 'bold'
  },
  formulario: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 25
  },
  secao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263D39',
    marginBottom: 15
  },
  input: {
    backgroundColor: '#FFF9F1',
    borderWidth: 1,
    borderColor: '#E5EBE5',
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    color: '#263D39',
    marginBottom: 12
  },
  inputGrande: {
    minHeight: 120
  },
  botaoPublicar: {
    backgroundColor: '#348F75',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center'
  },
  botaoPublicarTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5EBE5'
  },
  autor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 14
  },
  avatar: {
    backgroundColor: '#E5F5EC',
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center'
  },
  autorNome: {
    color: '#348F75',
    fontWeight: 'bold',
    flex: 1
  },
  acoes: {
    flexDirection: 'row',
    gap: 12
  },
  acao: {
    padding: 5
  },
  postTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263D39',
    marginBottom: 7
  },
  postTexto: {
    fontSize: 15,
    lineHeight: 23,
    color: '#647873'
  },
  data: {
    fontSize: 12,
    color: '#647873',
    marginTop: 12
  },
  vazio: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center'
  },
  vazioTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263D39',
    marginTop: 12
  },
  botaoResponder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5EBE5',
    marginTop: 15,
    paddingTop: 14
  },
  responderTexto: {
    color: '#348F75',
    fontWeight: 'bold',
    fontSize: 13
  },
  areaComentarios: {
    backgroundColor: '#F5F8F5',
    borderRadius: 14,
    padding: 12,
    marginTop: 14
  },
  semComentarios: {
    color: '#647873',
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 12
  },
  comentario: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15
  },
  avatarPequeno: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E5F5EC',
    alignItems: 'center',
    justifyContent: 'center'
  },
  comentarioInfo: { flex: 1 },
  comentarioAutor: {
    color: '#348F75',
    fontWeight: 'bold',
    fontSize: 13
  },
  comentarioTexto: {
    color: '#263D39',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 3
  },
  linhaResposta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8
  },
  inputComentario: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5EBE5',
    borderRadius: 14,
    padding: 12,
    fontSize: 14,
    color: '#263D39',
    maxHeight: 100
  },
  enviar: {
    backgroundColor: '#348F75',
    borderRadius: 12,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center'
  }
});