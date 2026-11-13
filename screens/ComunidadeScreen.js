import { useState, useEffect } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, Platform
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import firebase from '../config/config';
import NajaMensagem from '../components/NajaMensagem';

export default function ComunidadeScreen() {
  const usuario = firebase.auth().currentUser;
  const uid = usuario?.uid;

  const [nome, setNome] = useState('Programador');
  const [publicacoes, setPublicacoes] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [texto, setTexto] = useState('');
  const [criando, setCriando] = useState(false);
  const [editando, setEditando] = useState(null);
  const [aberto, setAberto] = useState(null);
  const [comentario, setComentario] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // Mensagens e vibração.
  function avisar(titulo, mensagem) {
    if (Platform.OS === 'web') window.alert(titulo + '\n\n' + mensagem);
    else Alert.alert(titulo, mensagem);
  }

  async function vibrar() {
    if (Platform.OS !== 'web') {
      try {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (erro) {
        console.log(erro);
      }
    }
  }

  // Carrega o nome e as publicações.
  useEffect(() => {
    if (!uid) {
      setCarregando(false);
      return;
    }

    const perfil = firebase.database().ref('usuarios/' + uid + '/nome');
    const ref = firebase.database().ref('comunidade/publicacoes');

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

    perfil.on('value', atualizarNome);
    ref.on('value', atualizarPublicacoes, erro => {
      console.log(erro);
      setCarregando(false);
      avisar('Erro', 'Não foi possível carregar as publicações.');
    });

    return () => {
      perfil.off('value', atualizarNome);
      ref.off('value', atualizarPublicacoes);
    };
  }, [uid]);

  // Limpa o formulário.
  function cancelar() {
    setTitulo('');
    setTexto('');
    setCriando(false);
    setEditando(null);
  }

  // Abre o formulário.
  function novaPublicacao() {
    if (criando) {
      cancelar();
    } else {
      cancelar();
      setCriando(true);
    }
  }

  // Prepara uma publicação para edição.
  function editar(post) {
    setTitulo(post.titulo);
    setTexto(post.texto);
    setEditando(post.id);
    setCriando(true);
  }

  // Publica ou salva alterações.
  async function salvar() {
    if (!titulo.trim() || !texto.trim()) {
      avisar('Atenção', 'Preencha o título e a descrição.');
      return;
    }

    if (!uid || salvando) return;

    setSalvando(true);

    try {
      const ref = firebase.database().ref('comunidade/publicacoes');

      if (editando) {
        await ref.child(editando).update({
          titulo: titulo.trim(),
          texto: texto.trim()
        });
      } else {
        await ref.push({
          autorId: uid,
          autorNome: nome,
          titulo: titulo.trim(),
          texto: texto.trim(),
          data: firebase.database.ServerValue.TIMESTAMP
        });
      }

      cancelar();
      await vibrar();

    } catch (erro) {
      console.log('Erro ao publicar:', erro);
      avisar('Erro', 'Não foi possível salvar a publicação.');
    }

    setSalvando(false);
  }

  // Exclui uma publicação e seus comentários.
  async function excluir(id) {
    try {
      await firebase.database().ref('comunidade/publicacoes/' + id).remove();

      if (editando === id) cancelar();
      if (aberto === id) setAberto(null);

    } catch (erro) {
      console.log(erro);
      avisar('Erro', 'Não foi possível excluir a publicação.');
    }
  }

  // Confirma antes de excluir.
  function confirmarExclusao(id) {
    if (Platform.OS === 'web') {
      if (window.confirm('Excluir esta publicação e seus comentários?')) excluir(id);
      return;
    }

    Alert.alert('Excluir publicação', 'Deseja excluir esta publicação e seus comentários?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => excluir(id) }
    ]);
  }

  // Abre ou fecha os comentários.
  function abrirComentarios(id) {
    setAberto(atual => atual === id ? null : id);
    setComentario('');
  }

  // Envia um comentário.
  async function enviarComentario(id) {
    if (!comentario.trim() || !uid || enviando) return;

    setEnviando(true);

    try {
      await firebase.database()
        .ref('comunidade/publicacoes/' + id + '/comentarios')
        .push({
          autorId: uid,
          autorNome: nome,
          texto: comentario.trim(),
          data: firebase.database.ServerValue.TIMESTAMP
        });

      setComentario('');
      await vibrar();

    } catch (erro) {
      console.log(erro);
      avisar('Erro', 'Não foi possível enviar o comentário.');
    }

    setEnviando(false);
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.titulo}>Comunidade</Text>
      <Text style={styles.subtitulo}>Aprender é melhor quando estamos juntos!</Text>

      <NajaMensagem
        imagem={require('../assets/naja/naja_feliz.png')}
        fala="Tem alguma dúvida sobre programação? Compartilhe aqui! Outros estudantes podem ajudar... e eu prometo não fingir que sei tudo!"
      />

      <TouchableOpacity style={styles.botaoNovo} onPress={novaPublicacao}>
        <Ionicons name={criando ? 'close' : 'add'} size={21} color="#FFFFFF" />
        <Text style={styles.botaoNovoTexto}>{criando ? 'Cancelar' : 'Nova publicação'}</Text>
      </TouchableOpacity>

      {criando && (
        <View style={styles.formulario}>
          <Text style={styles.secao}>{editando ? 'Editar dúvida' : 'Nova dúvida'}</Text>

          <TextInput style={styles.input} placeholder="Título da sua dúvida" placeholderTextColor="#647873" value={titulo} onChangeText={setTitulo} maxLength={100} />

          <TextInput style={[styles.input, styles.inputGrande]} placeholder="Explique sua dúvida..." placeholderTextColor="#647873" value={texto} onChangeText={setTexto} maxLength={1000} multiline textAlignVertical="top" />

          <TouchableOpacity style={styles.botaoPublicar} onPress={salvar} disabled={salvando}>
            <Text style={styles.botaoPublicarTexto}>{salvando ? 'Salvando...' : editando ? 'Salvar alterações' : 'Publicar dúvida'}</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.secao}>Publicações recentes</Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#348F75" />
      ) : publicacoes.length === 0 ? (
        <View style={styles.vazio}>
          <Ionicons name="chatbubbles-outline" size={42} color="#72CBA8" />
          <Text style={styles.vazioTitulo}>Nenhuma publicação ainda!</Text>
          <Text style={styles.vazioTexto}>Seja o primeiro a compartilhar uma dúvida.</Text>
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
                  <Ionicons name="person" size={19} color="#348F75" />
                </View>

                <Text style={styles.autorNome}>{post.autorNome}</Text>

                {post.autorId === uid && (
                  <View style={styles.acoes}>
                    <TouchableOpacity onPress={() => editar(post)}>
                      <Ionicons name="create-outline" size={22} color="#348F75" />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => confirmarExclusao(post.id)}>
                      <Ionicons name="trash-outline" size={22} color="#D65C65" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <Text style={styles.postTitulo}>{post.titulo}</Text>
              <Text style={styles.postTexto}>{post.texto}</Text>

              <Text style={styles.data}>
                {post.data ? new Date(post.data).toLocaleDateString('pt-BR') : 'Agora'}
              </Text>

              <TouchableOpacity style={styles.responder} onPress={() => abrirComentarios(post.id)}>
                <Ionicons name="chatbubble-outline" size={20} color="#348F75" />
                <Text style={styles.responderTexto}>
                  {aberto === post.id ? 'Ocultar' : 'Responder'} · {comentarios.length}
                  {comentarios.length === 1 ? ' comentário' : ' comentários'}
                </Text>
              </TouchableOpacity>

              {aberto === post.id && (
                <View style={styles.comentarios}>
                  {comentarios.length === 0 ? (
                    <Text style={styles.vazioTexto}>Ainda não há comentários. Seja o primeiro!</Text>
                  ) : (
                    comentarios.map(item => (
                      <View key={item.id} style={styles.comentario}>
                        <View style={styles.avatarPequeno}>
                          <Ionicons name="person" size={15} color="#348F75" />
                        </View>

                        <View style={styles.comentarioInfo}>
                          <Text style={styles.comentarioAutor}>{item.autorNome}</Text>
                          <Text style={styles.comentarioTexto}>{item.texto}</Text>
                          <Text style={styles.data}>
                            {item.data ? new Date(item.data).toLocaleDateString('pt-BR') : 'Agora'}
                          </Text>
                        </View>
                      </View>
                    ))
                  )}

                  <View style={styles.linhaResposta}>
                    <TextInput style={styles.inputComentario} placeholder="Escreva um comentário..." placeholderTextColor="#647873" value={comentario} onChangeText={setComentario} maxLength={500} multiline />

                    <TouchableOpacity style={[styles.enviar, (!comentario.trim() || enviando) && styles.desabilitado]} disabled={!comentario.trim() || enviando} onPress={() => enviarComentario(post.id)}>
                      <Ionicons name="send" size={20} color="#FFFFFF" />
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
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  container: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#263D39' },
  subtitulo: { fontSize: 14, color: '#647873', marginTop: 5, marginBottom: 20 },
  botaoNovo: { backgroundColor: '#348F75', borderRadius: 14, padding: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 15, marginBottom: 25 },
  botaoNovoTexto: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  formulario: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, marginBottom: 25, borderWidth: 1, borderColor: '#E5EBE5' },
  secao: { fontSize: 19, fontWeight: 'bold', color: '#263D39', marginBottom: 15 },
  input: { backgroundColor: '#FFF9F1', borderWidth: 1, borderColor: '#E5EBE5', borderRadius: 14, padding: 14, fontSize: 15, color: '#263D39', marginBottom: 12 },
  inputGrande: { minHeight: 120 },
  botaoPublicar: { backgroundColor: '#348F75', padding: 15, borderRadius: 14, alignItems: 'center' },
  botaoPublicarTexto: { color: '#FFFFFF', fontWeight: 'bold' },
  vazio: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 30, alignItems: 'center' },
  vazioTitulo: { fontSize: 17, fontWeight: 'bold', color: '#263D39', marginTop: 12 },
  vazioTexto: { color: '#647873', fontSize: 14, textAlign: 'center', marginTop: 10 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: '#E5EBE5' },
  autor: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 14 },
  avatar: { backgroundColor: '#E5F5EC', width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  autorNome: { color: '#348F75', fontWeight: 'bold', flex: 1 },
  acoes: { flexDirection: 'row', gap: 15 },
  postTitulo: { fontSize: 17, fontWeight: 'bold', color: '#263D39', marginBottom: 7 },
  postTexto: { fontSize: 15, lineHeight: 23, color: '#647873' },
  data: { fontSize: 12, color: '#647873', marginTop: 12 },
  responder: { flexDirection: 'row', alignItems: 'center', gap: 8, borderTopWidth: 1, borderTopColor: '#E5EBE5', marginTop: 15, paddingTop: 14 },
  responderTexto: { color: '#348F75', fontWeight: 'bold', fontSize: 13 },
  comentarios: { backgroundColor: '#F5F8F5', borderRadius: 14, padding: 12, marginTop: 14 },
  comentario: { flexDirection: 'row', gap: 10, marginBottom: 15 },
  avatarPequeno: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E5F5EC', alignItems: 'center', justifyContent: 'center' },
  comentarioInfo: { flex: 1 },
  comentarioAutor: { color: '#348F75', fontWeight: 'bold', fontSize: 13 },
  comentarioTexto: { color: '#263D39', fontSize: 14, lineHeight: 21, marginTop: 3 },
  linhaResposta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  inputComentario: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5EBE5', borderRadius: 14, padding: 12, fontSize: 14, color: '#263D39', maxHeight: 100 },
  enviar: { backgroundColor: '#348F75', borderRadius: 12, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  desabilitado: { opacity: 0.5 }
});