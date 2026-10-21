import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardLicao({ titulo, status, aoPressionar }) {
  const bloqueada = status === 'bloqueada';

  const cor = status === 'perfeita' ? '#A87928'
    : status === 'concluida' ? '#348F75'
    : bloqueada ? '#647873' : '#348F75';

  const fundo = status === 'perfeita' ? '#F4BF62'
    : status === 'concluida' ? '#E5F5EC'
    : bloqueada ? '#F1F3EF' : '#FFFFFF';

  const icone = status === 'perfeita' || status === 'concluida'
    ? 'checkmark-circle'
    : bloqueada ? 'lock-closed' : 'play-circle';

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: fundo, opacity: bloqueada ? 0.6 : 1 }
      ]}
      onPress={aoPressionar}
      disabled={bloqueada}
      activeOpacity={0.7}
    >
      <Ionicons name={icone} size={30} color={cor} />

      <View style={styles.textos}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={{ color: cor, marginTop: 4 }}>
          {status === 'perfeita' ? 'Perfeita'
            : status === 'concluida' ? 'Concluída'
            : status === 'disponivel' ? 'Disponível'
            : 'Bloqueada'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5EBE5',
  },
  textos: {
    marginLeft: 15,
    flex: 1,
  },
  titulo: {
    color: '#263D39',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
