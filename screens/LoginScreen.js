import { useState } from 'react';
import {
  Text, TextInput, TouchableOpacity, ScrollView,
  Image, StyleSheet, Alert, KeyboardAvoidingView, Platform
} from 'react-native';

import firebase from '../config/config';
import Botao from '../components/Botao';

export default function LoginScreen() {
  const [cadastro, setCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  function mostrarErro(erro) {
    if (erro.code === 'auth/invalid-email') {
      Alert.alert('E-mail inválido', 'Confira o endereço de e-mail informado.');
      return;
    }

    if (!cadastro) {
      Alert.alert('Ops!', 'E-mail ou senha incorretos.');
      return;
    }

    if (erro.code === 'auth/email-already-in-use') {
      Alert.alert('E-mail já cadastrado', 'Esse e-mail já possui uma conta. Experimente entrar!');
    } else if (erro.code === 'auth/weak-password') {
      Alert.alert('Senha muito curta', 'Sua senha precisa ter pelo menos 6 caracteres.');
    } else {
      Alert.alert('Erro', 'Não foi possível criar sua conta. Tente novamente.');
    }
  }

  async function entrar() {
    if (!email.trim() || !senha || (cadastro && !nome.trim())) {
      Alert.alert('Atenção', 'Preencha todos os campos antes de continuar.');
      return;
    }

    if (carregando) return;

    setCarregando(true);

    try {
      const emailLimpo = email.trim();

      if (cadastro) {
        const resultado = await firebase.auth().createUserWithEmailAndPassword(emailLimpo, senha);

        await firebase.database().ref('usuarios/' + resultado.user.uid).set({
          nome: nome.trim(),
          email: emailLimpo,
          xp: 0,
          nivel: 1,
          licoes: {},
          recordes: {},
          estatisticas: { acertos: 0, erros: 0 },
          conquistas: {},
          historico: {}
        });

      } else {
        await firebase.auth().signInWithEmailAndPassword(emailLimpo, senha);
      }

    } catch (erro) {
      console.log('Erro:', erro);
      mostrarErro(erro);

    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.tela} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" showsVerticalScrollIndicator={false}>

        <Image source={require('../assets/logotipo_anacode.png')} style={styles.logo} resizeMode="contain" />

        <Text style={styles.slogan}>Aprenda. Programe. Evolua.</Text>

        <Image source={require('../assets/naja/naja_feliz.png')} style={styles.naja} resizeMode="contain" />

        <Text style={styles.titulo}>{cadastro ? 'Criar conta' : 'Bem-vindo de volta!'}</Text>

        {cadastro && (
          <TextInput style={styles.input} placeholder="Seu nome" placeholderTextColor="#647873" value={nome} onChangeText={setNome} autoCapitalize="words" />
        )}

        <TextInput style={styles.input} placeholder="E-mail" placeholderTextColor="#647873" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} value={email} onChangeText={setEmail} />

        <TextInput style={styles.input} placeholder="Senha" placeholderTextColor="#647873" secureTextEntry value={senha} onChangeText={setSenha} />

        <Botao titulo={carregando ? 'Aguarde...' : cadastro ? 'Cadastrar' : 'Entrar'} onPress={entrar} desabilitado={carregando} />

        <TouchableOpacity onPress={() => setCadastro(!cadastro)} disabled={carregando}>
          <Text style={styles.alternar}>{cadastro ? 'Já tem uma conta? Entrar' : 'Não tem conta? Cadastre-se'}</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#FFF9F1' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 25, paddingBottom: 40 },
  logo: { width: 240, height: 90, alignSelf: 'center' },
  slogan: { color: '#647873', textAlign: 'center' },
  naja: { width: 155, height: 155, alignSelf: 'center', marginVertical: 10 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#263D39', marginBottom: 15, textAlign: 'center' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5EBE5', borderRadius: 14, padding: 15, fontSize: 16, marginBottom: 12, color: '#263D39' },
  alternar: { textAlign: 'center', color: '#348F75', marginTop: 18, fontWeight: 'bold' }
});