import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

const AboutScreen = () => {
  return (
    <ScrollView style={{flex: 1, backgroundColor: '#f9f9f9'}}>
      <View style={styles.container}>
        <Image 
          source={require('../../assets/Foto saya.jpeg')} 
          style={styles.fotoProfil} 
        />

        <Text style={styles.nama}>Sultan Muhammad Fachlid Jakarai</Text>
        <Text style={styles.nim}>NIM: 2410501011</Text>
        
        <View style={styles.kartuInfo}>
          <Text style={styles.label}>Kelas A</Text>
          <Text style={styles.isi}>Pemrograman Mobile Lanjut - D3 SI</Text>
          
          <View style={styles.garis} />
          
          <Text style={styles.label}>Tema UTS</Text>
          <Text style={styles.isi}>Tema B: MovieDex - Katalog Film</Text>
          
          <View style={styles.garis} />

          <Text style={styles.label}>Credit API</Text>
          <Text style={styles.isi}>TVMaze API - https://api.tvmaze.com/</Text>
        </View>

        <Text style={styles.footer}>© 2026 - UPN Veteran Jakarta</Text>
      </View>
    </ScrollView>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 25, paddingTop: 60 },
  fotoProfil: { width: 150, height: 150, borderRadius: 75, borderWidth: 4, borderColor: '#e74c3c', marginBottom: 20 },
  nama: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#2c3e50' },
  nim: { fontSize: 18, color: '#7f8c8d', marginBottom: 30 },
  kartuInfo: { width: '100%', backgroundColor: 'white', padding: 20, borderRadius: 15, elevation: 3 },
  label: { fontSize: 12, fontWeight: 'bold', color: '#95a5a6', textTransform: 'uppercase' },
  isi: { fontSize: 16, color: '#34495e', marginBottom: 10, marginTop: 2 },
  garis: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  footer: { marginTop: 50, color: '#bdc3c7', fontSize: 12 }
});