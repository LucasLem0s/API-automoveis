import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import api from '../services/api';

export default function CarForm({ carro, onSuccess }) {
  const [nome, setNome] = useState(carro ? carro.nome : '');
  const [marca, setMarca] = useState(carro ? carro.marca : '');
  const [modelo, setModelo] = useState(carro ? carro.modelo : '');
  const [ano, setAno] = useState(carro ? carro.ano : '');
  const [cor, setCor] = useState(carro ? carro.cor : '');
  const [descricao, setDescricao] = useState(carro ? carro.descricao : '');

  const handleSubmit = async () => {
    try {
      if (carro) {
        // Atualizar carro existente
        await api.put(`/automoveis/${carro.id}`, { nome, marca, modelo, ano, cor, descricao });
      } else {
        // Criar novo carro
        await api.post('/automoveis', { nome, marca, modelo, ano, cor, descricao });
      }
      onSuccess(); // atualiza a lista
    } catch (error) {
      console.error('Erro ao salvar carro:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Marca" value={marca} onChangeText={setMarca} style={styles.input} />
      <TextInput placeholder="Modelo" value={modelo} onChangeText={setModelo} style={styles.input} />
      <TextInput placeholder="Ano" value={ano} onChangeText={setAno} style={styles.input} />
      <TextInput placeholder="Cor" value={cor} onChangeText={setCor} style={styles.input} />
      <TextInput placeholder="Descrição" value={descricao} onChangeText={setDescricao} style={styles.input} multiline />
      <Button title={carro ? "Atualizar" : "Cadastrar"} onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', marginBottom: 15, padding: 10, borderRadius: 5 },
});
