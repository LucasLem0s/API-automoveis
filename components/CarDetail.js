import React from 'react';
import { View, Text, Button, Alert, StyleSheet, ScrollView } from 'react-native';
import api from '../services/api';

export default function CarDetail({ carro, onDelete, onAlterar }) {
  const handleDelete = async () => {
    Alert.alert(
      "Excluir",
      "Deseja realmente excluir este carro?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          onPress: async () => {
            await api.delete(`/automoveis/${carro.id}`);
            onDelete(); // atualiza lista
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.nome}>{carro.nome}</Text>
      <Text>{carro.marca} - {carro.modelo}</Text>
      <Text>{carro.ano} - {carro.cor}</Text>
      {carro.descricao ? <Text>{carro.descricao}</Text> : null}

      <View style={{ marginTop: 20 }}>
        <Button title="Alterar" onPress={() => onAlterar(carro)} />
        <View style={{ marginTop: 10 }}>
          <Button title="Excluir" onPress={handleDelete} color="red" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  nome: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});
