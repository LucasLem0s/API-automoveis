import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CarItem({ carro, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.nome}>{carro.nome}</Text>
      <Text>{carro.marca} - {carro.modelo}</Text>
      <Text>{carro.ano} - {carro.cor}</Text>
      {carro.descricao ? <Text>{carro.descricao}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f2f2f2',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  nome: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
