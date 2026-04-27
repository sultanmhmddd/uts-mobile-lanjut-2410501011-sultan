import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const SearchScreen = () => {
  const [inputCari, setInputCari] = useState('');
  const [pesanError, setPesanError] = useState('');

  const cekPencarian = () => {
    if (inputCari.trim() === '') {
      setPesanError('Waduh, jangan kosong dong!');
    } else if (inputCari.length < 3) {
      setPesanError('Minimal ketik 3 huruf ya!');
    } else {
      setPesanError('');
      alert('Lagi nyari: ' + inputCari);
    }
  };

  return (
    <View style={{padding: 20}}>
      <Text style={{fontSize: 20, fontWeight: 'bold', marginBottom: 15}}>Cari Film Marvel</Text>
      <TextInput
        style={styles.kolomInput}
        placeholder="Ketik judul disini..."
        value={inputCari}
        onChangeText={(t) => setInputCari(t)}
      />
      {pesanError ? <Text style={styles.err}>{pesanError}</Text> : null}

      <TouchableOpacity style={styles.btnCari} onPress={cekPencarian}>
        <Text style={{color: 'white', fontWeight: 'bold'}}>CARI SEKARANG</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  kolomInput: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, backgroundColor: '#fff' },
  err: { color: 'red', marginTop: 5, fontSize: 13, marginLeft: 5 },
  btnCari: { backgroundColor: '#2980b9', padding: 15, borderRadius: 8, marginTop: 15, alignItems: 'center' }
});