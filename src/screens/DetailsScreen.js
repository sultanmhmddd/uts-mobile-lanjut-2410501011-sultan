import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const DetailsScreen = ({ route }) => {
  const { film } = route.params;

  return (
    <ScrollView style={{backgroundColor: 'white'}}>
      <Image 
        source={{ uri: film.image?.original }} 
        style={styles.gambarGede} 
      />
      <View style={{padding: 20}}>
        <Text style={styles.judulUtama}>{film.name}</Text>
        
        <View style={styles.boxDetail}>
          <Text style={styles.teksKecil}>- Premiered: {film.premiered || '-'}</Text>
          <Text style={styles.teksKecil}>- Genres: {film.genres?.join(', ')}</Text>
          <Text style={styles.teksKecil}>- Runtime: {film.runtime} Minutes</Text>
          <Text style={styles.teksKecil}>- Language: {film.language}</Text>
          <Text style={styles.teksKecil}>- Average Rating: {film.rating?.average || 'No Rating'}</Text>
        </View>

        <TouchableOpacity 
          style={styles.tombolFav}
          onPress={() => Alert.alert('Mantap!', film.name + ' udah masuk ke daftar favorit kamu.')}
        >
          <Text style={{color: 'white', fontWeight: 'bold'}}>TAMBAH KE FAVORIT</Text>
        </TouchableOpacity>

        <Text style={{fontWeight: 'bold', marginTop: 25, fontSize: 18}}>Ringkasan Cerita:</Text>
        <Text style={styles.summaryTeks}>
          {film.summary ? film.summary.replace(/<[^>]*>?/gm, '') : 'Gak ada ringkasan buat film ini.'}
        </Text>
      </View>
    </ScrollView>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  gambarGede: { width: '100%', height: 450, resizeMode: 'cover' },
  judulUtama: { fontSize: 26, fontWeight: 'bold', marginBottom: 15 },
  boxDetail: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 12 },
  teksKecil: { fontSize: 15, marginBottom: 6, color: '#444' },
  tombolFav: { backgroundColor: '#e74c3c', padding: 16, borderRadius: 10, marginTop: 20, alignItems: 'center' },
  summaryTeks: { lineHeight: 22, color: '#333', textAlign: 'justify', marginTop: 10 }
});