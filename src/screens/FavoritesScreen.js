import React, { useContext } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';
import { FavoriteContext } from '../context/FavoriteContext';
import { Ionicons } from '@expo/vector-icons';

const FavoritesScreen = ({ navigation }) => {
  const { listFavorit, hapusFavorit } = useContext(FavoriteContext);

  if (listFavorit.length === 0) {
    return (
      <View style={styles.tengah}>
        <Ionicons name="heart-dislike-outline" size={80} color="#ccc" />
        <Text style={styles.teksKosong}>Belum ada film favorit nih.</Text>
        <TouchableOpacity 
          style={styles.btnCari} 
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={{color: '#fff', fontWeight: 'bold'}}>Cari Film</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={listFavorit}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.areaKlik} 
              onPress={() => navigation.navigate('Details', { showId: item.id })}
            >
              <Image 
                source={{ uri: item.image?.medium || 'https://via.placeholder.com/100' }} 
                style={styles.poster} 
              />
              <View style={styles.info}>
                <Text style={styles.judul} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.genre}>{item.genres?.join(', ')}</Text>
                <Text style={styles.rating}>⭐ {item.rating?.average || 'N/A'}</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.btnHapus} 
              onPress={() => hapusFavorit(item.id)}
            >
              <Ionicons name="trash-outline" size={24} color="#e74c3c" />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  tengah: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  teksKosong: { fontSize: 16, color: 'gray', marginTop: 10, marginBottom: 20 },
  btnCari: { backgroundColor: '#e74c3c', paddingHorizontal: 25, paddingVertical: 12, borderRadius: 25 },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginBottom: 15, 
    borderRadius: 12, 
    elevation: 3, 
    overflow: 'hidden',
    alignItems: 'center'
  },
  areaKlik: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  poster: { width: 70, height: 100 },
  info: { flex: 1, padding: 12 },
  judul: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  genre: { fontSize: 13, color: 'gray', marginVertical: 4 },
  rating: { fontSize: 13, color: '#f1c40f', fontWeight: 'bold' },
  btnHapus: { padding: 20 }
});

export default FavoritesScreen;