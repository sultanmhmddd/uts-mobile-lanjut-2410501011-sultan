import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  ActivityIndicator, 
  StyleSheet,
  TouchableOpacity 
} from 'react-native';
import axios from 'axios';

const HomeScreen = () => {
  const [dataFilm, setDataFilm] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const ambilData = async () => {
    try {
      const res = await axios.get('https://api.tvmaze.com/search/shows?q=spider');
      setDataFilm(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setIsError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  if (loading) {
    return (
      <View style={styles.tengah}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Tunggu bentar ya...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.tengah}>
        <Text>Waduh, gagal ambil data nih. Cek internet kamu!</Text>
      </View>
    );
  }

  return (
    <View style={styles.wadah}>
      <FlatList
        data={dataFilm}
        keyExtractor={(item) => item.show.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image
              source={{ uri: item.show.image ? item.show.image.medium : 'https://via.placeholder.com/150' }}
              style={styles.gambar}
            />
            <View style={styles.info}>
              <Text style={styles.judul}>{item.show.name}</Text>
              <Text style={styles.rating}>Rating: {item.show.rating.average || 'No Rating'}</Text>
              <Text style={styles.genre}>{item.show.genres.join(', ')}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  wadah: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  tengah: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 10,
    flexDirection: 'row',
    borderRadius: 10,
    elevation: 3,
  },
  gambar: {
    width: 80,
    height: 120,
    borderRadius: 5,
  },
  info: {
    marginLeft: 15,
    justifyContent: 'center',
    flex: 1,
  },
  judul: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  rating: {
    color: '#f39c12',
    fontWeight: '600',
  },
  genre: {
    color: 'gray',
    fontSize: 12,
    marginTop: 5,
  },
});