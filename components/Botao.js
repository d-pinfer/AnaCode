import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Botao({ titulo, onPress, cor = '#348F75' }) {
  const claro = cor === '#FFFFFF' || cor === '#E5F5EC' || cor === '#F4BF62';

  return (
    <TouchableOpacity
      style={[
        styles.botao,
        {
          backgroundColor: cor,
          borderColor: cor === '#E5F5EC' ? '#348F75' : '#E5EBE5',
        }
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.texto,
        { color: claro ? '#263D39' : '#FFFFFF' }
      ]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    padding: 16,
    borderRadius: 16,
    marginTop: 15,
    alignItems: 'center',
    borderWidth: 1,
  },
  texto: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});