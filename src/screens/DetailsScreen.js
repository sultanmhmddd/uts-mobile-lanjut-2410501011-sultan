import React, { useState, useEffect, useContext } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  StyleSheet, 
  ActivityIndicator, 
  TouchableOpacity,
  SafeAreaView 
} from 'react-native';
import axios from 'axios';
import { FavoriteContext } from '../context/FavoriteContext';

const DetailsScreen = ({ route }) => {
  const { showId } = route.params;
  
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { tambahFavorit, listFavorit } = useContext(FavoriteContext);

  useEffect(() => {
    const ambilDetail = async () => {
      try {
        const res = await axios.get(`https://api.tvmaze.com/shows/${showId}`, { timeout: 5000 });
        setMovie(res.data);
      } catch (e) {
        console.log(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    ambilDetail();
  }, [showId]);

  const isFavorit = listFavorit.find(item => item.id === showId);

  const bersihkanSummary = (html) => {
    if (!html) return "Tidak ada ringkasan untuk film ini.";
    const teksPolos = html.replace(/<[^>]*>?/gm, ''); 
    return `Film ini menceritakan tentang ${teksPolos}`; 
  };

  if (loading) {
    return (
      <View style={styles.tengah}>
        <ActivityIndicator size="large" color="#e74c3c" />
        <Text style={{marginTop: 10}}>Menarik data lengkap...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.tengah}>
        <Text style={{color: 'red', fontWeight: 'bold'}}>Gagal memuat data detail</Text>
        <Text>Cek koneksi internet Sultan dulu ya.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Image 
          source={{ uri: movie.image?.original || 'https://via.placeholder.com/400' }} 
          style={styles.poster} 
          resizeMode="cover"
        />

        <View style={styles.infoBox}>
          <Text style={styles.judul}>{movie.name}</Text>
          
          <Text style={styles.rating}>⭐ {movie.rating?.average || 'N/A'} / 10</Text>

          <View style={styles.genreRow}>
            {movie.genres?.map((g, index) => (
              <View key={index} style={styles.badge}>
                <Text style={styles.badgeText}>{g}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity 
            style={[styles.btnFavorit, isFavorit && {backgroundColor: '#2ecc71'}]} 
            onPress={() => tambahFavorit(movie)}
            disabled={isFavorit}
          >
            <Text style={styles.btnTeks}>
              {isFavorit ? '✓ Sudah di Favorit' : '+ Tambah ke Favorit'}
            </Text>
          </TouchableOpacity>

          <View style={styles.garis} />

          <Text style={styles.subJudul}>Jadwal Tayang:</Text>
          <Text style={styles.isi}>
            Hari: {movie.schedule?.days?.join(', ') || 'Tidak ada jadwal'}
            {"\n"}Jam: {movie.schedule?.time || '--:--'} ({movie.runtime || '0'} Menit)
          </Text>

          <View style={styles.garis} />

          <Text style={styles.subJudul}>Ringkasan:</Text>
          <Text style={styles.summaryTeks}>
            {bersihkanSummary(movie.summary)}
          </Text>
          
          <Text style={styles.credit}>Status: {movie.status}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  tengah: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContainer: { paddingBottom: 30 },
  poster: { width: '100%', height: 450 },
  infoBox: { padding: 20, marginTop: -30, backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  judul: { fontSize: 26, fontWeight: 'bold', color: '#2c3e50' },
  rating: { fontSize: 18, color: '#f1c40f', marginVertical: 5, fontWeight: '600' },
  genreRow: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 },
  badge: { backgroundColor: '#f1f2f6', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 15, marginRight: 8, marginBottom: 5 },
  badgeText: { fontSize: 12, color: '#57604f' },
  btnFavorit: { backgroundColor: '#e74c3c', padding: 15, borderRadius: 12, alignItems: 'center', marginVertical: 15 },
  btnTeks: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  garis: { height: 1, backgroundColor: '#eee', marginVertical: 15 },
  subJudul: { fontSize: 18, fontWeight: 'bold', marginBottom: 5, color: '#34495e' },
  isi: { fontSize: 15, color: '#7f8c8d', lineHeight: 22 },
  summaryTeks: { fontSize: 15, color: '#2c3e50', lineHeight: 24, textAlign: 'justify' },
  credit: { marginTop: 20, fontSize: 12, color: '#bdc3c7', fontStyle: 'italic' }
});

export default DetailsScreen;