# MovieDex - Katalog Film & Series
Aplikasi MovieDex adalah platform katalog film yang memungkinkan pengguna untuk mencari, melihat detail jadwal tayang, dan menyimpan daftar film favorit. Proyek ini dibangun untuk memenuhi tugas UTS mata kuliah Pengembangan Aplikasi Mobile Lanjut.

## Identitas Pengembang
* **Nama:** Sultan Muhammad Fachlid Jakarai
* **NIM:** 2410501011
* **Kelas:** A D3 SISTEM INFORMASI
* **Tema:** Tema B (MovieDex)

## Tech Stack
Aplikasi ini menggunakan spesifikasi sesuai dengan `package.json`:
* **Framework:** React Native 0.81.5 (Expo SDK 54.0.33)
* **Navigation:** React Navigation v7.2.2 (Bottom Tabs & Stack)
* **HTTP Client:** Axios v1.15.2
* **State Management:** Context API (React Hooks: `useContext`, `useState`)
* **Bahasa:** JavaScript (ES6+)

## Fitur Utama (Tema B)
1.  **Home:** Menampilkan daftar show populer dari endpoint `/shows` dengan sistem Grid.
2.  **Browse:** Filter cepat berdasarkan genre film (Action, Anime, Comedy, dll).
3.  **Detail:** Informasi lengkap meliputi Poster, Summary (Bahasa Indonesia), Rating, Genre, dan Jadwal Tayang (Schedule).
4.  **Favorit:** Manajemen state untuk menyimpan dan menghapus film favorit tanpa fetch ulang.
5.  **Search:** Pencarian judul film dengan validasi minimal 3 karakter.
6.  **About:** Profil pengembang dan atribusi API.

## Cara Instalasi & Menjalankan
Menginstal Node.js dan memiliki aplikasi Expo Go di smartphone.

1.  **Clone Repository:**
    ```bash
    git clone https://github.com/sultanmhmddd/uts-mobile-lanjut-2410501011-sultan
    ```
2.  **Masuk ke Folder Proyek:**
    ```bash
    cd uts-mobile-lanjut-MovieDex
    ```
3.  **Install Dependencies:**
    ```bash
    npm install
    ```
4.  **Jalankan Project:**
    ```bash
    npx expo start
    ```
5.  **Akses Aplikasi:** Scan QR Code yang muncul melalui kamera (iOS) atau aplikasi Expo Go (Android).

## Screenshots
Tangkapan layar aplikasi dapat ditemukan pada folder `/screenshots`:
1. **Home:** ![Home](./screenshots/home.jpeg)
2. **Detail:** ![Detail](./screenshots/detail.jpeg)
3. **Favorites:** ![Favorites](./screenshots/favorites.jpeg)
4. **Search:** ![Search](./screenshots/search.jpeg)
5. **About:** ![About](./screenshots/about.jpeg)

## Link Demo
https://drive.google.com/drive/folders/1Lg_Ng1lCXp92I_jTl_sqpeHwqdkC2uwx?usp=sharing

## State Management: Justifikasi Context API
Dalam aplikasi ini, saya memilih Context API untuk mengelola data film favorit. 

**Justifikasi:**
Pemilihan Context API didasarkan pada kompleksitas aplikasi yang masih dalam skala menengah. Context API merupakan solusi native dari React yang sangat efisien untuk mengalirkan data (state) ke berbagai layar tanpa perlu melakukan prop drilling yang rumit. Dibandingkan dengan library eksternal seperti Redux atau Zustand yang tersedia di `package.json`, Context API lebih unggul dalam hal kemudahan implementasi dan ukuran bundle yang lebih ringan untuk fitur "Tambah ke Favorit".

## Referensi
Daftar dokumentasi dan tutorial yang digunakan sebagai acuan pengerjaan:
* **TVMaze API Documentation:** https://www.tvmaze.com/api
* **React Navigation (Tab & Stack):** https://reactnavigation.org/docs/getting-started/
* **Axios HTTP Client:** https://axios-http.com/docs/api_intro
* **React Context API:** https://react.dev/learn/passing-data-deeply-with-context
* **Expo Documentation:** https://docs.expo.dev/

## Refleksi Pengerjaan
Selama pengerjaan proyek MovieDex ini, saya belajar banyak tentang bagaimana membangun aplikasi mobile yang responsif dan terintegrasi dengan data real-time. Tantangan terbesar yang saya hadapi adalah menangani sinkronisasi data antara hasil pencarian di Search Screen dengan status favorit di Detail Screen. Saya harus memastikan bahwa saat pengguna menambahkan film ke favorit, state global segera diperbarui agar halaman Favorites Screen tetap akurat.

Selain itu, saya menghadapi kendala teknis terkait pemuatan gambar (assets) pada About Screen yang sempat mengalami error unable to resolve. Namun, melalui proses troubleshooting jalur direktori (relative path), masalah tersebut berhasil diselesaikan. Saya juga belajar pentingnya validasi input pada sisi klien untuk mencegah pengiriman permintaan API yang tidak perlu, seperti membatasi pencarian minimal 3 karakter. Pengalaman ini memperdalam pemahaman saya mengenai siklus hidup komponen React dan pentingnya error handling demi pengalaman pengguna yang lebih baik.