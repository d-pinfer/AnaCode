import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Botao({ titulo, onPress, cor }) {
  return (
    <TouchableOpacity
      style={[styles.botao, { backgroundColor: cor || '#8B5CF6'}]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.texto}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  texto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});