import React from 'react';
import { StyleSheet, View, Image, Dimensions, Text } from 'react-native';

const { width } = Dimensions.get('window'); // ambil ukuran layar

const Flexbox = () => {
  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.blackBox} />
        <View style={styles.yellowBox} />
        <View style={styles.blackBox} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Image
          source={require('./assets/images/logo-with-motto-3.png')}
          style={styles.logo}
        />
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.blackBox} />
        <View style={styles.yellowBox} />
        <View style={styles.blackBox} />
      </View>
    </View>
  );
};

export default Flexbox;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-start', // rata kiri
    alignItems: 'center',
    backgroundColor: 'red',
    paddingVertical: 20,
    paddingHorizontal: 10, // biar gak nempel ke pinggir
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'blue',
    paddingVertical: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.6, // 60% dari lebar layar
    height: width * 0.6,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  blackBox: {
    width: width * 0.15,
    height: width * 0.15,
    backgroundColor: 'black',
    marginRight: 10, // kasih jarak antar kotak
  },
  yellowBox: {
    width: width * 0.15,
    height: width * 0.15,
    backgroundColor: 'yellow',
    marginRight: 10, // kasih jarak antar kotak
  },
});
