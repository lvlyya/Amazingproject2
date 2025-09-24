import React from 'react';
import { View, Text, TextInput as RNTextInput, StyleSheet } from 'react-native';

type InputProps = {
  label: string;
  placeholder: string;
  secureTextEntry?: boolean;
};

const TextInput = ({
  label,
  placeholder,
  secureTextEntry = false,
}: InputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <RNTextInput
        style={styles.input}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
};

export default TextInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
  },
});
