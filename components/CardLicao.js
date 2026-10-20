import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardLicao({ titulo, status, aoPressionar }) {
  const bloqueada = status === 'bloqueada';

  const cor = status === 'perfeita' ? '#FFD700'
    : status === 'concluida' ? '#4ADE80'
    : bloqueada ? '#999' : '#C4B5FD';

  const icone = status === 'perfeita' || status === 'concluida'
    ? 'checkmark-circle'
    : bloqueada ? 'lock-closed' : 'play-circle';

  return (
    <TouchableOpacity
      style={[styles.card, { opacity: bloqueada ? 0.5 : 1 }]}
      onPress={aoPressionar}
      disabled={bloqueada}
      activeOpacity={0.7}
    >
      <Ionicons name={icone} size={30} color={cor} />

      <View style={styles.textos}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={{ color: cor }}>
          {status === 'perfeita' ? 'perfeita' : status}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#262238',
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textos: {
    marginLeft: 15,
    flex: 1,
  },
  titulo: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});
