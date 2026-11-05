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
        <Text style={styles.fala}>{fala}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    width: '100%',
  },
  naja: {
    width: 90,
    height: 100,
  },
  balao: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EBE5',
    borderWidth: 1,
    borderRadius: 18,
    padding: 15,
    marginLeft: 10,
  },
  fala: {
    color: '#263D39',
    fontSize: 14,
    lineHeight: 21,
  },
});
