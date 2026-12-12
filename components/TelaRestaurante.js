import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TelaRestaurante({ route, navigation }) {
  const { restaurante } = route.params;

  return (
    <View style={styles.container}>
      {restaurante.image ? (
        <Image source={{ uri: restaurante.image }} style={styles.imagem} />
      ) : null}
      <Text style={styles.texto}>{restaurante.name}</Text>

      <View style={styles.botoes}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Atualiza Restaurante', { restaurante })}
        >
          <Ionicons name="create-outline" size={26} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('Exclui Restaurante', { restaurante })}
        >
          <Ionicons name="trash-outline" size={26} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, margin: 14, alignItems: 'center' },
  imagem: { width: '100%', height: 180, borderRadius: 10 },
  texto: { fontSize: 20, fontWeight: 'bold', color: '#5e405b', marginVertical: 10 },
  botoes: { flexDirection: 'row', gap: 30 },
});
