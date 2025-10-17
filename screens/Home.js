import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, Button, StyleSheet, ActivityIndicator, Modal } from 'react-native';
import api from '../services/api';
import CarItem from '../components/CarItem';
import CarForm from '../components/CarForm';
import CarDetail from '../components/CarDetail';

export default function Home() {
  const [carros, setCarros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [formVisible, setFormVisible] = useState(false);

  const carregarCarros = async () => {
    setLoading(true);
    try {
      const response = await api.get('/automoveis');
      setCarros(response.data);
    } catch (error) {
      console.error('Erro ao buscar API:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarCarros();
  }, []);

  // Abrir modal de detalhes
  const abrirDetalhes = (carro) => {
    setSelectedCar(carro);
    setModalVisible(true);
  };

  // Abrir formulário para criar
  const abrirCadastro = () => {
    setSelectedCar(null);
    setFormVisible(true);
  };

  // Abrir formulário para alterar
  const abrirFormAlterar = (carro) => {
    setSelectedCar(carro);
    setFormVisible(true);
    setModalVisible(false); // fecha modal de detalhes
  };

  // Fechar modais e atualizar lista
  const fecharModal = () => {
    setModalVisible(false);
    setFormVisible(false);
    carregarCarros();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Carregando carros...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button title="Cadastrar Novo Carro" onPress={abrirCadastro} />

      <FlatList
        data={carros}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CarItem carro={item} onPress={() => abrirDetalhes(item)} />
        )}
      />

      {/* Modal de detalhes */}
      <Modal visible={modalVisible} animationType="slide">
        <CarDetail
          carro={selectedCar}
          onDelete={fecharModal}
          onAlterar={abrirFormAlterar} // função para abrir formulário com dados
        />
        <Button title="Fechar" onPress={() => setModalVisible(false)} />
      </Modal>

      {/* Modal de formulário */}
      <Modal visible={formVisible} animationType="slide">
        <CarForm carro={selectedCar} onSuccess={fecharModal} />
        <Button title="Cancelar" onPress={() => setFormVisible(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
