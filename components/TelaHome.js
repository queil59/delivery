import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Image, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TelaHome({ navigation }) {
  const [restaurantes, setRestaurantes] = useState([]);

  // recarrega a lista sempre que a tela volta a aparecer
  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem('restaurantes')
        .then((dados) => setRestaurantes(dados ? JSON.parse(dados) : []))
        .catch((error) => console.error('Erro ao carregar restaurantes:', error));
    }, [])
  );

  return (
    <View style={styles.container}>
      <Button
        title="Novo Restaurante"
        onPress={() => navigation.navigate('Novo Restaurante')}
        color="#ff5252"
      />

      <FlatList
        data={restaurantes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum restaurante cadastrado.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Restaurante', { restaurante: item })}
          >
            {item.image ? <Image source={{ uri: item.image }} style={styles.imagem} /> : null}
            <Text style={styles.texto}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, margin: 14 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBCD',
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  imagem: { width: 50, height: 50, borderRadius: 8 },
  texto: { marginHorizontal: 10, fontWeight: 'bold', color: '#5e405b' },
  vazio: { marginTop: 20, textAlign: 'center' },
});
