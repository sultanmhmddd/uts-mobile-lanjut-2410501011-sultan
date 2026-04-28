import React, { useContext } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FavoriteContext } from '../context/FavoriteContext';

const FavoritesScreen = () => {
  const { listFavorit, hapusFavorit } = useContext(FavoriteContext);

  if (listFavorit.length === 0) {
    return (
      <View style={styles.pusat}>
        <Text>Belum ada film yang kamu sukai</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={listFavorit}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image?.medium }} style={styles.img} />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.judul}>{item.name}</Text>
              <TouchableOpacity 
                style={styles.btnHapus} 
                onPress={() => hapusFavorit(item.id)}
              >
                <Text style={{ color: 'red' }}>Hapus dari Favorit</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  pusat: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { flexDirection: 'row', padding: 15, borderBottomWidth: 0.5, borderColor: '#ccc', alignItems: 'center' },
  img: { width: 50, height: 75, borderRadius: 5 },
  judul: { fontSize: 16, fontWeight: 'bold' },
  btnHapus: { marginTop: 10, borderWidth: 1, borderColor: 'red', padding: 5, borderRadius: 5, width: 130, alignItems: 'center' }
});

export default FavoritesScreen;