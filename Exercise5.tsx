import React from 'react';
import { View, StyleSheet } from 'react-native';
import Title from './components/Title';
import TextInput from './components/TextInput';
import Button from './components/Button';

const Exercise5 = () => {
  return (
    <View style={styles.container}>
      <Title text="Welcome" />

      <TextInput label="Username" placeholder="Masukkan username anda" />
      <TextInput
        label="Password"
        placeholder="Masukkan password anda"
        secureTextEntry
      />

      <Button label="Sign In" color="orange" colorText="white" />

      <Button label="Sign in Google" color="red" colorText="white" />
      <Button label="Sign in Facebook" color="blue" colorText="white" />
      <Button label="Sign in Apple" color="black" colorText="white" />
    </View>
  );
};

export default Exercise5;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});
