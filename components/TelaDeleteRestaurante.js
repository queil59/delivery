import React, { useState } from 'react';
import { View, Text, Button, Modal, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TelaDeleteRestaurante({ route, navigation }) {
  const { restaurante } = route.params;
  const [modalVisivel, setModalVisivel] = useState(false);

  const mudaModal = () => {
    setModalVisivel(!modalVisivel);
  };

  const deletaRestaurante = async () => {
    try {
      const restaurantesString = await AsyncStorage.getItem('restaurantes');
      const restaurantes = restaurantesString ? JSON.parse(restaurantesString) : [];

      // filter mantém todos os restaurantes, menos o que será excluído
      const updatedRestaurantes = restaurantes.filter(
        (rest) => rest.id !== restaurante.id
      );

      await AsyncStorage.setItem('restaurantes', JSON.stringify(updatedRestaurantes));
      mudaModal();
      navigation.popToTop(); // volta para a primeira tela (Home)
    } catch (error) {
      console.error('Erro ao excluir restaurante:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Restaurante: {restaurante.name}</Text>
      <Button title="Excluir Restaurante" onPress={mudaModal} color="#ff5252" />

      <Modal visible={modalVisivel} transparent animationType="fade" onRequestClose={mudaModal}>
        <View style={styles.fundo}>
          <View style={styles.modalContainer}>
            <Text>Deseja realmente excluir o restaurante: {restaurante.name}?</Text>
            <Button title="Cancelar" onPress={mudaModal} color="#ff5252" />
            <Button title="Confirmar Exclusão" onPress={deletaRestaurante} color="#ff5252" />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  fundo: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 16,
    gap: 10,
  },
  texto: {
    marginHorizontal: 10,
    fontWeight: 'bold',
    color: '#5e405b',
  },
});
