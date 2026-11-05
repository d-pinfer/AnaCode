import { useState } from 'react';
import {
  View, Text, TextInput, Image,
  TouchableOpacity, ScrollView, StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import firebase from '../config/config';

export default function LoginScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cadastro, setCadastro] = useState(false);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function continuar() {
    if (!email.trim() || !senha || (cadastro && !nome.trim())) {
      setErro('Preencha todos os campos!');
      return;
    }

    setErro('');
    setCarregando(true);

    try {
      if (cadastro) {
        const resultado = await firebase.auth()
          .createUserWithEmailAndPassword(email.trim(), senha);

        const uid = resultado.user.uid;

        await firebase.database().ref('usuarios/' + uid).set({
          nome: nome.trim(),
          email: resultado.user.email,
          xp: 0,
          nivel: 1
        });

      } else {
        await firebase.auth()
          .signInWithEmailAndPassword(email.trim(), senha);
      }

    } catch (e) {
      if (e.code === 'auth/email-already-in-use') {
        setErro('Este e-mail já está cadastrado.');
      } else if (e.code === 'auth/invalid-email') {
        setErro('Digite um e-mail válido.');
      } else if (e.code === 'auth/weak-password') {
        setErro('Escolha uma senha mais forte.');
      } else if (
        e.code === 'auth/wrong-password' ||
        e.code === 'auth/user-not-found' ||
        e.code === 'auth/invalid-credential'
      ) {
        setErro('E-mail ou senha incorretos.');
      } else if (e.code === 'PERMISSION_DENIED') {
        setErro('Conta criada, mas não foi possível salvar o perfil.');
      } else {
        setErro('Não foi possível concluir a operação.');
      }

      console.log('Firebase:', e.code, e.message);
    }

    setCarregando(false);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={require('../assets/logotipo_anacode.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Image
          source={require('../assets/naja/naja_feliz.png')}
          style={styles.naja}
          resizeMode="contain"
        />

        <Text style={styles.titulo}>
          {cadastro ? 'Criar conta' : 'Bem-vindo de volta!'}
        </Text>

        <Text style={styles.subtitulo}>
          {cadastro
            ? 'Comece sua jornada com a Naja!'
            : 'Entre para continuar aprendendo.'}
        </Text>

        {cadastro && (
          <TextInput
            style={styles.campo}
            placeholder="Seu nome"
            placeholderTextColor="#647873"
            value={nome}
            onChangeText={setNome}
          />
        )}

        <TextInput
          style={styles.campo}
          placeholder="E-mail"
          placeholderTextColor="#647873"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.campo}
          placeholder="Senha"
          placeholderTextColor="#647873"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        {erro !== '' && (
          <Text style={styles.erro}>{erro}</Text>
        )}

        <TouchableOpacity
          style={styles.botao}
          onPress={continuar}
          disabled={carregando}
        >
          <Text style={styles.textoBotao}>
            {carregando
              ? 'Aguarde...'
              : cadastro ? 'Cadastrar' : 'Entrar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            setCadastro(!cadastro);
            setErro('');
          }}
        >
          <Text style={styles.link}>
            {cadastro
              ? 'Já tenho conta — Entrar'
              : 'Não tenho conta — Cadastrar'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FFF9F1',
  },
  container: {
    flexGrow: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 230,
    height: 80,
  },
  naja: {
    width: 150,
    height: 150,
    marginBottom: 15,
  },
  titulo: {
    color: '#263D39',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#647873',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  campo: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EBE5',
    borderWidth: 1,
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    width: '100%',
    color: '#263D39',
    fontSize: 16,
  },
  erro: {
    backgroundColor: '#FCEAEC',
    color: '#D65C65',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
    width: '100%',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#348F75',
    padding: 16,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: '#348F75',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 20,
  },
});
