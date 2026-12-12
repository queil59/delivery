import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TelaAddRestaurante({ navigation }) {
  const [nomeRestaurante, setNomeRestaurante] = useState('');
  const [imageRestaurante, setImageRestaurante] = useState('');

  const handleAddRestaurante = async () => {
    if (!nomeRestaurante.trim()) {
      Alert.alert('Atenção', 'Informe o nome do restaurante.');
      return;
    }

    try {
      const restaurantesString = await AsyncStorage.getItem('restaurantes');
      const restaurantes = restaurantesString ? JSON.parse(restaurantesString) : [];

      restaurantes.push({
        id: Date.now().toString(),
        name: nomeRestaurante,
        image: imageRestaurante,
      });

      await AsyncStorage.setItem('restaurantes', JSON.stringify(restaurantes));
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao cadastrar restaurante:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Nome do Restaurante:</Text>
      <TextInput style={styles.input} value={nomeRestaurante} onChangeText={setNomeRestaurante} />

      <Text style={styles.texto}>Endereço da Imagem:</Text>
      <TextInput style={styles.input} value={imageRestaurante} onChangeText={setImageRestaurante} />

      <Button title="Cadastrar Restaurante" onPress={handleAddRestaurante} color="#ff5252" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, margin: 14 },
  input: {
    backgroundColor: '#FFEBCD',
    marginHorizontal: 10,
    marginBottom: 10,
    paddingLeft: 8,
    borderRadius: 10,
    height: 40,
    paddingVertical: 0,
  },
  texto: { marginHorizontal: 10, fontWeight: 'bold', color: '#5e405b' },
});
