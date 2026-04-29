import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  ActivityIndicator, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  RefreshControl,
  SafeAreaView 
} from 'react-native';
import axios from 'axios';

const HomeScreen = ({ navigation }) => {
  const [dataAsli, setDataAsli] = useState([]); 
  const [dataFilter, setDataFilter] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [genreAktif, setGenreAktif] = useState('All');

  const daftarGenre = ['All', 'Action', 'Anime', 'Comedy', 'Drama', 'Horror', 'Science-Fiction'];

  const ambilData = async () => {
    try {
      setError(false);
      const res = await axios.get('https://api.tvmaze.com/shows', { timeout: 5000 });
      setDataAsli(res.data);
      setDataFilter(res.data);
    } catch (err) {
      console.log("Error Fetching:", err);
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    ambilData();
  };

  const filterGenre = (genre) => {
    setGenreAktif(genre);
    if (genre === 'All') {
      setDataFilter(dataAsli);
    } else {
      const hasilSaring = dataAsli.filter(item => 
        item.genres.includes(genre)
      );
      setDataFilter(hasilSaring);
    }
  };

  if (loading) {
    return (
      <View style={styles.layarTengah}>
        <ActivityIndicator size="large" color="#e74c3c" />
        <Text style={{ marginTop: 10 }}>Tunggu Sebentar</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.layarTengah}>
        <Text style={styles.teksError}>Gagal memuat data</Text>
        <Text style={{ textAlign: 'center', marginBottom: 20 }}>Coba cek internet atau refresh lagi</Text>
        <TouchableOpacity style={styles.btnCoba} onPress={ambilData}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>COBA LAGI</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.wadah}>
      <View style={styles.boxGenre}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {daftarGenre.map((g) => (
            <TouchableOpacity 
              key={g} 
              style={[styles.chip, genreAktif === g && styles.chipAktif]} 
              onPress={() => filterGenre(g)}
            >
              <Text style={[styles.teksChip, genreAktif === g && { color: 'white' }]}>{g}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={dataFilter}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} 
        columnWrapperStyle={styles.row}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Details', { showId: item.id })}
          >
            <Image 
              source={{ uri: item.image?.medium || 'https://via.placeholder.com/150' }} 
              style={styles.poster} 
            />
            <View style={styles.info}>
              <Text style={styles.judul} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.rating}>⭐ {item.rating?.average || '0.0'}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  wadah: { flex: 1, backgroundColor: '#f5f6fa' },
  layarTengah: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  teksError: { fontSize: 18, color: 'red', fontWeight: 'bold', marginBottom: 5 },
  btnCoba: { backgroundColor: '#e74c3c', padding: 12, borderRadius: 8, width: 150, alignItems: 'center' },
  boxGenre: { paddingVertical: 15, paddingLeft: 10 },
  chip: { paddingHorizontal: 18, paddingVertical: 8, backgroundColor: '#fff', borderRadius: 20, marginRight: 10, elevation: 2 },
  chipAktif: { backgroundColor: '#e74c3c' },
  teksChip: { fontWeight: 'bold', color: '#7f8c8d' },
  row: { justifyContent: 'space-between', paddingHorizontal: 10 },
  card: { backgroundColor: '#fff', width: '48%', marginBottom: 15, borderRadius: 10, overflow: 'hidden', elevation: 3 },
  poster: { width: '100%', height: 220 },
  info: { padding: 10 },
  judul: { fontWeight: 'bold', fontSize: 14 },
  rating: { fontSize: 12, color: '#f1c40f', marginTop: 3 }
});