import React from 'react';
import { Text, StyleSheet } from 'react-native';

type TitleProps = {
  text: string;
};

const Title = ({ text }: TitleProps) => {
  return <Text style={styles.title}>{text}</Text>;
};

export default Title;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});
