import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardLicao({
  numero,
  titulo,
  descricao,
  estado,
  onPress
}) {
  const bloqueada = estado === 'bloqueada';
  const perfeita = estado === 'perfeita';
  const concluida = estado === 'concluida';

  const fundo = perfeita
    ? '#FFF3D7'
    : concluida
      ? '#E5F5EC'
      : bloqueada
        ? '#F0F2F0'
        : '#FFFFFF';

  const icone = perfeita
    ? 'star'
    : concluida
      ? 'checkmark-circle'
      : bloqueada
        ? 'lock-closed'
        : 'play-circle';

  const cor = perfeita
    ? '#B78A35'
    : bloqueada
      ? '#A5ACA8'
      : '#348F75';

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: fundo }]}
      onPress={onPress}
      disabled={bloqueada}
    >
      <View style={styles.numero}>
        <Text style={styles.numeroTexto}>{numero}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.descricao}>{descricao}</Text>

        <Text style={[styles.estado, { color: cor }]}>
          {perfeita
            ? 'Gabaritada'
            : concluida
              ? 'Concluída'
              : bloqueada
                ? 'Bloqueada'
                : 'Disponível'}
        </Text>
      </View>

      <Ionicons name={icone} size={27} color={cor} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E5EBE5',
  },
  numero: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#E5F5EC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numeroTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#348F75',
  },
  info: { flex: 1 },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263D39',
  },
  descricao: {
    fontSize: 13,
    color: '#647873',
    marginTop: 3,
  },
  estado: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 6,
  },
});
