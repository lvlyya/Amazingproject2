import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import TextInput from './components/TextInput';
import Button from './components/Button';
import { Alert } from 'react-native';

const Exercise6 = () => {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    address: '',
    phone: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const handleRegister = () => {
    console.log('Data Registrasi:', form);
    // atau tampilkan pop-up
    Alert.alert('Registrasi Berhasil!', 'Nama: ${form.name}');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registration</Text>

      <TextInput
        label="Name"
        placeholder="Masukan nama lengkap anda"
        value={form.name}
        onChangeText={text => handleChange('name', text)}
      />
      <TextInput
        label="Username"
        placeholder="Masukan username anda"
        value={form.username}
        onChangeText={text => handleChange('username', text)}
      />
      <TextInput
        label="Email"
        placeholder="Masukan email anda"
        keyboardType="email-address"
        value={form.email}
        onChangeText={text => handleChange('email', text)}
      />
      <TextInput
        label="Address"
        placeholder="Masukan alamat anda"
        value={form.address}
        onChangeText={text => handleChange('address', text)}
      />
      <TextInput
        label="Phone Number"
        placeholder="Masukan nomor telepon anda"
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={text => handleChange('phone', text)}
      />

      <Button label="Register" onPress={handleRegister} />
    </ScrollView>
  );
};

export default Exercise6;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
