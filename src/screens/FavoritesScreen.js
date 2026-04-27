import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const FavoritesScreen = () => {
  const dataFavorit = [{ id: '1', name: 'Iron Man' }, { id: '2', name: 'Thor' }];

  return (
    <View style={{flex: 1, padding: 20}}>
      <Text style={{fontSize: 22, fontWeight: 'bold', marginBottom: 20}}>Favorit Saya</Text>
      <FlatList
        data={dataFavorit}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.baris}>
            <Text style={{fontSize: 16}}>{item.name}</Text>
            <TouchableOpacity onPress={() => alert('Dihapus!')}>
              <Text style={{color: 'red', fontWeight: 'bold'}}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  baris: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 8, 
    marginBottom: 10,
    elevation: 2
  }
});