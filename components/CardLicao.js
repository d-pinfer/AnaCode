import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CardLicao({ titulo, status, aoPressionar }) {

  const concluida = status === 'concluida';
  const bloqueada = status === 'bloqueada';

  const corStatus = concluida
    ? '#4ADE80'
    : bloqueada
      ? '#9CA3AF'
      : '#C4B5FD';

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { opacity: bloqueada ? 0.5 : 1 }
      ]}
      onPress={aoPressionar}
      disabled={bloqueada}
      activeOpacity={0.7}
    >
      <View>
        <Text
          style={[
            styles.titulo,
            { color: bloqueada ? '#9CA3AF' : '#FFFFFF' }
          ]}
        >
          {titulo}
        </Text>

        <Text style={[styles.status, { color: corStatus }]}>
          {concluida
            ? 'Concluída'
            : bloqueada
              ? 'Bloqueada'
              : 'Disponível'}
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
    width: '100%',
  },

  titulo: {
    fontSize: 17,
    fontWeight: 'bold',
  },

  status: {
    fontSize: 14,
    marginTop: 5,
  },
});