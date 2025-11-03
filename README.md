Fitur Utama

1. **Autentikasi & Login (JWT Token)**
   - Endpoint: `/api/auth/login`
   - Fungsi: User login menggunakan email & password untuk mendapatkan token.

2. **Manajemen Data Pengguna**
   - Tambah User: `POST /api/users`
   - Update User: `PUT /api/users/:id`
   - Lihat User: `GET /api/users/:id`

3. **Pencatatan Presensi**
   - Tambah Presensi: `POST /api/attendance`
   - Lihat Riwayat Presensi: `GET /api/attendance/history/:user_id`

4. **Rekap Kehadiran**
   - Menampilkan jumlah hadir, izin, dan alpha tiap user:  
     `GET /api/attendance/summary/:user_id`

    ![alt text](image-1.png)
    ![alt text](image-2.png)
    ![alt text](<Screenshot 2025-11-03 193950.png>)
    ![alt text](<Screenshot 2025-11-03 194103.png>)
    ![alt text](<Screenshot 2025-11-03 194119.png>)


     