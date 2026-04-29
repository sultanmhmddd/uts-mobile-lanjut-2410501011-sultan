import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, 
  FlatList, Image, StyleSheet, ActivityIndicator, SafeAreaView 
} from 'react-native';
import axios from 'axios';

const SearchScreen = ({ navigation }) => {
  const [cari, setCari] = useState('');
  const [hasil, setHasil] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pesanError, setPesanError] = useState('');

  const prosesCari = async () => {
    if (!cari.trim()) {
      setPesanError('Input tidak boleh kosong!');
      return;
    }
    if (cari.length < 3) {
      setPesanError('Ketik minimal 3 huruf ya!');
      return;
    }

    setPesanError('');
    setLoading(true);
    
    try {
      const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${cari}`);
      setHasil(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cari Show & Film</Text>
        <TextInput
          style={[styles.input, pesanError ? {borderColor: 'red'} : null]}
          placeholder="Masukkan judul film..."
          value={cari}
          onChangeText={(txt) => setCari(txt)}
        />
        {pesanError ? <Text style={styles.txtError}>{pesanError}</Text> : null}

        <TouchableOpacity style={styles.btn} onPress={prosesCari}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnTxt}>CARI</Text>}
        </TouchableOpacity>
      </View>

      <FlatList
        data={hasil}
        keyExtractor={(item) => item.show.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Details', { showId: item.show.id })}
          >
            <Image 
              source={{ uri: item.show.image?.medium || 'https://via.placeholder.com/100' }} 
              style={styles.thumb} 
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.show.name}</Text>
              <Text style={{color: 'gray'}}>{item.show.genres?.join(', ')}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 20, backgroundColor: '#f8f8f8' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  txtError: { color: 'red', fontSize: 12, marginTop: 5 },
  btn: { backgroundColor: '#e74c3c', padding: 15, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  btnTxt: { color: '#fff', fontWeight: 'bold' },
  card: { flexDirection: 'row', padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
  thumb: { width: 50, height: 75, borderRadius: 4 },
  info: { marginLeft: 15, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: 'bold' }
});

export default SearchScreen;