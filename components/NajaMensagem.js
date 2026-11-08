import { View, Text, Image, StyleSheet } from 'react-native';

export default function NajaMensagem({ imagem, fala }) {
  return (
    <View style={styles.container}>
      <Image
        source={imagem}
        style={styles.naja}
        resizeMode="contain"
      />

      <View style={styles.balao}>
        <Text style={styles.texto}>{fala}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    gap: 10,
  },
  naja: {
    width: 105,
    height: 115,
  },
  balao: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5EBE5',
  },
  texto: {
    color: '#263D39',
    fontSize: 14,
    lineHeight: 21,
  },
});
