import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TelaEditaRestaurante({ route, navigation }) {
  const { restaurante } = route.params;
  const [nomeRestaurante, setNomeRestaurante] = useState(restaurante.name);
  const [imageRestaurante, setImageRestaurante] = useState(restaurante.image);

  const handleUpdateRestaurante = async () => {
    if (!nomeRestaurante.trim()) {
      Alert.alert('Atenção', 'Informe o nome do restaurante.');
      return;
    }

    try {
      const restaurantesString = await AsyncStorage.getItem('restaurantes');
      const restaurantes = restaurantesString ? JSON.parse(restaurantesString) : [];

      // o ...rest mantém os outros campos (id, categoria etc.)
      const updatedRestaurantes = restaurantes.map((rest) => {
        if (rest.id === restaurante.id) {
          return { ...rest, name: nomeRestaurante, image: imageRestaurante };
        }
        return rest;
      });

      await AsyncStorage.setItem('restaurantes', JSON.stringify(updatedRestaurantes));
      navigation.popToTop(); // volta para a primeira tela (Home)
    } catch (error) {
      console.error('Erro ao atualizar restaurante:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Nome do Restaurante:</Text>
      <TextInput
        style={styles.input}
        value={nomeRestaurante}
        onChangeText={setNomeRestaurante}
      />

      <Text style={styles.texto}>Endereço da Imagem:</Text>
      <TextInput
        style={styles.input}
        value={imageRestaurante}
        onChangeText={setImageRestaurante}
      />

      <Button
        title="Atualizar Restaurante"
        onPress={handleUpdateRestaurante}
        color="#ff5252"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 14,
  },
  input: {
    backgroundColor: '#FFEBCD',
    marginHorizontal: 10,
    marginBottom: 10,
    paddingLeft: 8,
    borderRadius: 10,
    height: 40,
    paddingVertical: 0,
  },
  texto: {
    marginHorizontal: 10,
    fontWeight: 'bold',
    color: '#5e405b',
  },
});
