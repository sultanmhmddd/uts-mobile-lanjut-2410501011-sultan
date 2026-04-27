import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, Image, ActivityIndicator, 
  StyleSheet, TouchableOpacity, RefreshControl 
} from 'react-native';
import axios from 'axios';

const HomeScreen = ({ navigation }) => {
  const [dataFilm, setDataFilm] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [lagiRefresh, setLagiRefresh] = useState(false);

  const ambilDataApi = async () => {
    try {
      const res = await axios.get('https://api.tvmaze.com/search/shows?q=marvel', {
        timeout: 8000 
      });
      setDataFilm(res.data);
      setIsError(false); 
    } catch (e) {
      console.log('Ada masalah jaringan atau API mati:', e);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilDataApi();
  }, []);

  const pasDitarik = async () => {
    setLagiRefresh(true);
    await ambilDataApi();
    setLagiRefresh(false);
  };

  if (loading) {
    return (
      <View style={styles.pusat}>
        <ActivityIndicator size="large" color="blue" />
        <Text style={{marginTop: 10}}>Lagi nyari film...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.pusat}>
        <Text style={{color: 'red', textAlign: 'center', marginBottom: 15}}>
          Gagal ambil data nih. Cek internet kamu terus tarik ke bawah buat coba lagi!
        </Text>
        <FlatList
          data={[]}
          renderItem={null}
          refreshControl={
            <RefreshControl refreshing={lagiRefresh} onRefresh={pasDitarik} />
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={dataFilm}
        keyExtractor={(item) => item.show.id.toString()}
        refreshControl={
          <RefreshControl refreshing={lagiRefresh} onRefresh={pasDitarik} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Details', { film: item.show })}
          >
            <Image 
              source={{ uri: item.show.image ? item.show.image.medium : 'https://via.placeholder.com/150' }} 
              style={styles.poster} 
            />
            <View style={styles.info}>
              <Text style={styles.title}>{item.show.name}</Text>
              <Text style={{color: '#f39c12'}}>Rating: {item.show.rating?.average || 'N/A'}</Text>
              <Text style={{fontSize: 12, color: 'gray'}}>{item.show.genres?.join(', ')}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  pusat: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { flexDirection: 'row', backgroundColor: 'white', margin: 8, borderRadius: 10, padding: 10, elevation: 3 },
  poster: { width: 60, height: 90, borderRadius: 5 },
  info: { marginLeft: 15, justifyContent: 'center', flex: 1 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 }
});