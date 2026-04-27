import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: 'https://via.placeholder.com/150' }} 
        style={styles.foto} 
      />
      <Text style={styles.nama}>Sultan Muhammad Fachlid Jakarai</Text>
      <Text style={styles.nim}>NIM: 2410501011</Text>
      <Text style={styles.ket}>Kelas: A</Text>
      <Text style={styles.ket}>Tema: MovieDex (TVMaze API)</Text>
      
      <View style={{marginTop: 50}}>
        <Text style={{color: '#95a5a6'}}>Data API by: www.tvmaze.com</Text>
      </View>
    </View>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  foto: { width: 130, height: 130, borderRadius: 65, marginBottom: 20, borderWidth: 3, borderColor: '#3498db' },
  nama: { fontSize: 22, fontWeight: 'bold', color: '#2c3e50' },
  nim: { fontSize: 18, color: '#34495e', marginTop: 5 },
  ket: { fontSize: 16, color: '#7f8c8d', marginTop: 3 }
});