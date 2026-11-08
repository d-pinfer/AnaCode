import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Botao({
  titulo,
  onPress,
  cor = '#348F75',
  corTexto = '#FFFFFF',
  desabilitado = false
}) {
  return (
    <TouchableOpacity
      style={[
        styles.botao,
        { backgroundColor: cor },
        desabilitado && { opacity: 0.5 }
      ]}
      onPress={onPress}
      disabled={desabilitado}
    >
      <Text style={[styles.texto, { color: corTexto }]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginVertical: 5,
  },
  texto: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
