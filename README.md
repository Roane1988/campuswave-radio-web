# CampusWave 107.7 FM

> **It's You, It's Music, It's Campus Culture.**
>
> A fictional, student-run campus radio station built as a full-stack monorepo.

[English](#english) · [Bahasa Indonesia](#bahasa-indonesia)

---

## English

### 1. Project Overview

CampusWave 107.7 FM is a complete full-stack web radio demo. It combines a persistent live audio player, a weekly program schedule, a student news division, a podcast hub, and a song-request form in one responsive, mobile-first interface.

The project is split into two applications inside a single repository:

- **`client/`** — React + Vite single-page application.
- **`server/`** — Express REST API with in-memory mock data.

The frontend and backend run together locally with one command, and the repository includes a `vercel.json` configuration for deploying the API as serverless functions alongside the static Vite frontend.

### 2. Asset & Copyright Disclaimer

This is a **fictional campus radio identity**. It is not affiliated with, endorsed by, or connected to Universitas Multimedia Nusantara (UMN) or any real radio station.

- **No official UMNRadio logos, photos, or stream URLs are used.**
- The station name, shows, hosts, articles, addresses, and contact details are fictional.
- Cover images, banners, and portrait photos use **royalty-free Unsplash URLs**.
- All interface icons and the fictional station mark use **Lucide icons**.
- The live radio stream is the public **SomaFM Groove Salad** stream:
  `https://ice1.somafm.com/groovesalad-128-mp3`
- Podcast episodes use public **SoundHelix sample MP3s**:
  - `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3`
  - `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3`

Third-party assets remain subject to their respective licenses and terms of use. This project is intended for learning, prototyping, and demonstration purposes.

### 3. Tech Stack & Programming Languages

**Frontend**

- React 18
- Vite 6
- Tailwind CSS 4 with `@tailwindcss/vite`
- React Router 7
- Lucide React icons
- React Context API for global audio state
- HTML5 `<audio>` for uninterrupted playback across route changes

**Backend**

- Node.js
- Express 4
- CORS
- ES Modules (`"type": "module"`)

**Tooling & Deployment**

- npm workspaces-style scripts (without a formal workspace definition)
- `concurrently` for running both apps in one terminal
- Vercel (`vercel.json`) with `@vercel/node` and `@vercel/static-build`

**Languages used**

- JavaScript / JSX
- CSS (via Tailwind CSS)
- HTML
- JSON

### 4. Project Architecture

```text
project_UMNRadio/
├── package.json              # Root scripts + concurrently
├── vercel.json               # API functions + static frontend deployment
├── README.md
├── .gitignore
│
├── server/
│   ├── package.json          # type: module, express, cors
│   └── index.js              # Express app, mock data, REST endpoints
│
└── client/
    ├── package.json          # React, Vite, Tailwind, Router, Lucide
    ├── vite.config.js        # Tailwind plugin, host: true, /api proxy
    ├── index.html
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── App.jsx           # Router + AudioProvider
        ├── main.jsx
        ├── index.css         # Tailwind import + fonts + small utilities
        ├── context/
        │   └── AudioContext.jsx
        ├── components/
        │   ├── Layout.jsx    # Navbar, Footer, persistent player
        │   ├── ArticleCard.jsx
        │   ├── ArticleModal.jsx
        │   ├── PodcastCard.jsx
        │   ├── ShowCard.jsx
        │   ├── SectionHeading.jsx
        │   ├── LoadingState.jsx
        │   ├── ErrorState.jsx
        │   └── ScrollToTop.jsx
        ├── hooks/
        │   └── useFetch.js
        ├── lib/
        │   ├── api.js
        │   └── format.js
        └── pages/
            ├── Home.jsx
            ├── Articles.jsx
            ├── Programs.jsx
            ├── Podcasts.jsx
            ├── About.jsx
            └── NotFound.jsx
```

**Data flow**

1. React pages call `GET /api/...` through `fetch`.
2. In development, Vite proxies `/api` requests to `http://localhost:5001` (the backend default for cross-OS compatibility).
3. Express returns JSON from in-memory mock data.
4. `AudioContext` owns the single `<audio>` element at the root, so playback continues while navigating.
5. The song-request form sends `POST /api/requests`, and the API responds with HTTP `201`.

### 5. Features

- **Persistent global audio player** — play/pause, animated `LIVE` badge, show or track title, host/subtitle, mute toggle, and volume slider.
- **Sticky responsive navbar** — desktop and mobile navigation with a hamburger menu.
- **Comprehensive footer** — station address, quick links, social links, and division contact emails.
- **Home page** — full-width hero, live broadcast card, up-next show, interactive Monday–Friday schedule tabs (auto-selects today), latest news posts, partner cards, and a U-Podcast preview.
- **Articles page** — category filters (`ALL`, `CULTURE`, `ENTERTAINMENT`, `LIFESTYLE`) and a full article modal/drawer.
- **Programs page** — full weekly schedule with day filters and announcer details.
- **U-Podcast page** — episode grid with play buttons that load audio into the global player.
- **About page** — station profile, vision, mission, announcer profiles, and a working song request/shoutout form.
- **Mobile-first design** — navy `blue-950`, amber `amber-400`, and slate white palette, with Manrope and Space Grotesk fonts.

### 6. API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/home` | Station info, current show, upcoming show, schedules, articles, podcasts, partners, announcers |
| `GET` | `/api/schedules` | Full Monday–Friday program schedule |
| `GET` | `/api/articles` | News division articles |
| `GET` | `/api/podcasts` | U-Podcast episodes |
| `POST` | `/api/requests` | Submit a song request or shoutout |

**Song request example**

```bash
curl -X POST http://localhost:5001/api/requests \
  -H "Content-Type: application/json" \
  -d '{"sender":"Sam","song":"Paper Lanterns","message":"Happy birthday, Alex!"}'
```

Successful response: HTTP `201 Created`

```json
{
  "success": true,
  "message": "Your request has landed at the studio. Keep listening!",
  "request": {
    "id": 1,
    "sender": "Sam",
    "song": "Paper Lanterns",
    "message": "Happy birthday, Alex!",
    "createdAt": "2026-12-02T10:00:00.000Z",
    "status": "received"
  }
}
```

### 7. Prerequisites

- **Node.js 18 or newer** (Node.js 20 LTS recommended)
- **npm 9 or newer**
- A modern browser with HTML5 audio support
- Internet access for Unsplash images, the SomaFM stream, and SoundHelix sample audio

Check your versions:

```bash
node -v
npm -v
```

### 8. Run Locally — All Platforms

From the repository root:

```bash
# 1. Install root, server, and client dependencies
npm run install-all
```

If you prefer to run the installs manually:

```bash
npm install
npm --prefix server install
npm --prefix client install
```

Start both applications with one command:

```bash
npm run dev
```

This starts:

- Express API: `http://localhost:5001`
- Vite frontend: `http://localhost:5173`

Open `http://localhost:5173` in your browser. The backend defaults to port `5001` for cross-OS compatibility (macOS AirPlay Receiver uses port 5000).

You can also run each side separately in two terminals:

```bash
# Terminal 1
npm run server

# Terminal 2
npm run client
```

Production build check:

```bash
npm --prefix client run build
```

### 9. Step-by-Step by Operating System

#### Windows (PowerShell or Command Prompt)

1. Install Node.js 18+ from the official Node.js website.
2. Open PowerShell or Command Prompt.
3. Navigate to the project folder:
   ```powershell
   cd path\to\project_UMNRadio
   ```
4. Install dependencies:
   ```powershell
   npm run install-all
   ```
5. Start the project:
   ```powershell
   npm run dev
   ```
6. Open `http://localhost:5173`.
7. If Windows Firewall asks for permission for Node.js, allow access on **Private networks** so mobile devices on the same Wi-Fi can reach the dev server.
8. If port `5001` or `5173` is already in use:
   ```powershell
   netstat -ano | findstr :5001
   taskkill /PID <PID> /F
   ```

#### macOS

1. Install Node.js 18+ (using the official installer or Homebrew):
   ```bash
   brew install node
   ```
2. Open Terminal and navigate to the project:
   ```bash
   cd path/to/project_UMNRadio
   ```
3. Install dependencies:
   ```bash
   npm run install-all
   ```
4. Start the project:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173`.
6. If macOS asks whether to allow incoming connections for Node, choose **Allow**.
7. If a port is busy:
   ```bash
   lsof -i :5001
   kill -9 <PID>
   ```

#### Linux (Ubuntu, Debian, Fedora, Arch, etc.)

1. Install Node.js 18+ with your package manager or Node Version Manager (nvm). Example with Ubuntu/Debian and NodeSource:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
2. Navigate to the project:
   ```bash
   cd path/to/project_UMNRadio
   ```
3. Install dependencies:
   ```bash
   npm run install-all
   ```
4. Start the project:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173`.
6. If a port is busy:
   ```bash
   lsof -i :5001
   kill -9 <PID>
   ```
7. If you use a firewall such as `ufw`, allow the dev ports on your local network:
   ```bash
   sudo ufw allow 5173/tcp
   sudo ufw allow 5001/tcp
   ```

### 10. Test on a Mobile Device via `--host`

The Vite config already sets `server.host: true`, so the dev server is exposed on your local network.

1. Make sure your computer and phone are on the **same Wi-Fi network**.
2. Start the project on your computer:
   ```bash
   npm run dev
   ```
3. Find your computer's local IP address:
   - **macOS:** `ipconfig getifaddr en0` (or `en1` for some Wi-Fi setups)
   - **Linux:** `hostname -I`
   - **Windows:** run `ipconfig` and look for the IPv4 address of your Wi-Fi adapter
4. On your phone, open:
   ```text
   http://<YOUR_LOCAL_IP>:5173
   ```
   For example: `http://192.168.1.20:5173`
5. The phone talks to Vite on port `5173`. Vite proxies `/api` calls to `localhost:5001` **on your computer**, so the backend does not need to be exposed separately.

If the page does not load:

- Confirm both devices are on the same network (not a guest network with client isolation).
- Allow Node.js through your firewall on private/local networks.
- Check that the server is running on port `5001`.
- Try a different IP address if your machine has multiple network adapters.
- If you want to pass the flag manually anyway:
  ```bash
  npm --prefix client run dev -- --host
  ```

### 11. Deployment Notes

The root `vercel.json` is configured to:

- Build `server/index.js` as a Vercel serverless function.
- Route `/api/(.*)` requests to `server/index.js`.
- Build the Vite app from `client/package.json` with `distDir: "dist"`.
- Serve static assets through the filesystem handler and fall back to `/index.html` for client-side routes.

Deploy with the Vercel CLI or by importing the repository into Vercel. No environment variables are required for the demo.

---

## Bahasa Indonesia

### 1. Ringkasan Proyek

CampusWave 107.7 FM adalah demo radio kampus full-stack yang lengkap. Proyek ini menggabungkan pemutar audio live yang tetap berjalan saat berpindah halaman, jadwal program mingguan, divisi berita mahasiswa, pusat podcast, dan formulir request lagu dalam satu antarmuka responsif yang mengutamakan perangkat mobile.

Repositori ini terdiri dari dua aplikasi:

- **`client/`** — aplikasi single-page React + Vite.
- **`server/`** — REST API Express dengan data mock di memori.

Frontend dan backend dapat dijalankan bersamaan dengan satu perintah. Repositori juga menyertakan konfigurasi `vercel.json` untuk men-deploy API sebagai serverless function bersama frontend statis Vite.

### 2. Aset & Penafian Hak Cipta

Ini adalah **identitas radio kampus fiktif**. Proyek ini tidak berafiliasi dengan, tidak didukung oleh, dan tidak terhubung dengan Universitas Multimedia Nusantara (UMN) atau stasiun radio nyata mana pun.

- **Tidak ada logo, foto, atau URL stream resmi UMNRadio yang digunakan.**
- Nama stasiun, acara, penyiar, artikel, alamat, dan detail kontak bersifat fiktif.
- Gambar cover, banner, dan foto penyiar menggunakan **URL Unsplash yang bebas royalti**.
- Semua ikon antarmuka dan logo stasiun fiktif menggunakan **ikon Lucide**.
- Stream radio live menggunakan stream publik **SomaFM Groove Salad**:
  `https://ice1.somafm.com/groovesalad-128-mp3`
- Episode podcast menggunakan **sample MP3 publik dari SoundHelix**:
  - `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3`
  - `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3`

Aset pihak ketiga tetap tunduk pada lisensi dan ketentuan masing-masing. Proyek ini ditujukan untuk pembelajaran, prototipe, dan demonstrasi.

### 3. Tech Stack & Bahasa Pemrograman

**Frontend**

- React 18
- Vite 6
- Tailwind CSS 4 dengan `@tailwindcss/vite`
- React Router 7
- Ikon Lucide React
- React Context API untuk state audio global
- HTML5 `<audio>` agar audio tetap berjalan saat berpindah halaman

**Backend**

- Node.js
- Express 4
- CORS
- ES Modules (`"type": "module"`)

**Tooling & Deployment**

- Script npm di root untuk menjalankan kedua aplikasi
- `concurrently` untuk menjalankan server dan client dalam satu terminal
- Vercel (`vercel.json`) dengan `@vercel/node` dan `@vercel/static-build`

**Bahasa yang digunakan**

- JavaScript / JSX
- CSS (melalui Tailwind CSS)
- HTML
- JSON

### 4. Arsitektur Proyek

```text
project_UMNRadio/
├── package.json              # Script root + concurrently
├── vercel.json               # Serverless API + frontend statis
├── README.md
├── .gitignore
│
├── server/
│   ├── package.json          # type: module, express, cors
│   └── index.js              # Express app, data mock, endpoint REST
│
└── client/
    ├── package.json          # React, Vite, Tailwind, Router, Lucide
    ├── vite.config.js        # Plugin Tailwind, host: true, proxy /api
    ├── index.html
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── App.jsx           # Router + AudioProvider
        ├── main.jsx
        ├── index.css
        ├── context/
        │   └── AudioContext.jsx
        ├── components/
        │   ├── Layout.jsx    # Navbar, Footer, pemutar audio persisten
        │   ├── ArticleCard.jsx
        │   ├── ArticleModal.jsx
        │   ├── PodcastCard.jsx
        │   ├── ShowCard.jsx
        │   ├── SectionHeading.jsx
        │   ├── LoadingState.jsx
        │   ├── ErrorState.jsx
        │   └── ScrollToTop.jsx
        ├── hooks/
        │   └── useFetch.js
        ├── lib/
        │   ├── api.js
        │   └── format.js
        └── pages/
            ├── Home.jsx
            ├── Articles.jsx
            ├── Programs.jsx
            ├── Podcasts.jsx
            ├── About.jsx
            └── NotFound.jsx
```

**Alur data**

1. Halaman React memanggil `GET /api/...` menggunakan `fetch`.
2. Saat development, Vite mem-proxy request `/api` ke `http://localhost:5001` (default backend untuk kompatibilitas lintas OS).
3. Express mengembalikan JSON dari data mock di memori.
4. `AudioContext` memiliki satu elemen `<audio>` di root, sehingga audio tetap berjalan saat navigasi.
5. Form request lagu mengirim `POST /api/requests`, dan API merespons dengan HTTP `201`.

### 5. Fitur

- **Pemutar audio global persisten** — play/pause, badge `LIVE` beranimasi, judul acara/lagu, nama penyiar/subjudul, tombol mute, dan slider volume.
- **Navbar lengket dan responsif** — navigasi desktop dan mobile dengan menu hamburger.
- **Footer lengkap** — alamat stasiun, tautan cepat, tautan sosial, dan email kontak divisi.
- **Halaman Home** — hero lebar penuh, kartu siaran live, acara selanjutnya, tab jadwal Senin–Jumat interaktif (otomatis memilih hari ini), artikel berita terbaru, kartu mitra, dan preview U-Podcast.
- **Halaman Articles** — filter kategori (`ALL`, `CULTURE`, `ENTERTAINMENT`, `LIFESTYLE`) dan modal/drawer artikel lengkap.
- **Halaman Programs** — jadwal mingguan lengkap dengan filter hari dan detail penyiar.
- **Halaman U-Podcast** — grid episode dengan tombol play yang memuat audio ke pemutar global.
- **Halaman About** — profil stasiun, visi, misi, profil penyiar, dan formulir request lagu/shoutout yang berfungsi.
- **Desain mobile-first** — palet navy `blue-950`, amber `amber-400`, dan slate white, dengan font Manrope dan Space Grotesk.

### 6. Referensi API

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `/api/home` | Info stasiun, acara saat ini, acara berikutnya, jadwal, artikel, podcast, mitra, penyiar |
| `GET` | `/api/schedules` | Jadwal program Senin–Jumat |
| `GET` | `/api/articles` | Artikel divisi berita |
| `GET` | `/api/podcasts` | Episode U-Podcast |
| `POST` | `/api/requests` | Kirim request lagu atau shoutout |

**Contoh request lagu**

```bash
curl -X POST http://localhost:5001/api/requests \
  -H "Content-Type: application/json" \
  -d '{"sender":"Sam","song":"Paper Lanterns","message":"Selamat ulang tahun, Alex!"}'
```

Respons sukses: HTTP `201 Created`

```json
{
  "success": true,
  "message": "Your request has landed at the studio. Keep listening!",
  "request": {
    "id": 1,
    "sender": "Sam",
    "song": "Paper Lanterns",
    "message": "Selamat ulang tahun, Alex!",
    "createdAt": "2026-12-02T10:00:00.000Z",
    "status": "received"
  }
}
```

### 7. Prasyarat

- **Node.js 18 atau lebih baru** (disarankan Node.js 20 LTS)
- **npm 9 atau lebih baru**
- Browser modern yang mendukung audio HTML5
- Koneksi internet untuk gambar Unsplash, stream SomaFM, dan sample audio SoundHelix

Cek versi:

```bash
node -v
npm -v
```

### 8. Menjalankan Secara Lokal — Semua Platform

Dari folder root proyek:

```bash
# 1. Install dependency root, server, dan client
npm run install-all
```

Jika ingin install manual:

```bash
npm install
npm --prefix server install
npm --prefix client install
```

Jalankan kedua aplikasi dengan satu perintah:

```bash
npm run dev
```

Perintah ini menjalankan:

- Express API: `http://localhost:5001`
- Vite frontend: `http://localhost:5173`

Buka `http://localhost:5173` di browser. Backend menggunakan port `5001` secara default untuk kompatibilitas lintas OS (AirPlay Receiver di macOS memakai port 5000).

Anda juga dapat menjalankan masing-masing bagian di dua terminal:

```bash
# Terminal 1
npm run server

# Terminal 2
npm run client
```

Cek build produksi:

```bash
npm --prefix client run build
```

### 9. Langkah demi Langkah per Sistem Operasi

#### Windows (PowerShell atau Command Prompt)

1. Install Node.js 18+ dari situs resmi Node.js.
2. Buka PowerShell atau Command Prompt.
3. Masuk ke folder proyek:
   ```powershell
   cd path\to\project_UMNRadio
   ```
4. Install dependency:
   ```powershell
   npm run install-all
   ```
5. Jalankan proyek:
   ```powershell
   npm run dev
   ```
6. Buka `http://localhost:5173`.
7. Jika Windows Firewall meminta izin untuk Node.js, izinkan akses pada **Private networks** agar perangkat mobile di Wi-Fi yang sama dapat mengakses dev server.
8. Jika port `5001` atau `5173` sudah dipakai:
   ```powershell
   netstat -ano | findstr :5001
   taskkill /PID <PID> /F
   ```

#### macOS

1. Install Node.js 18+ (installer resmi atau Homebrew):
   ```bash
   brew install node
   ```
2. Buka Terminal dan masuk ke folder proyek:
   ```bash
   cd path/to/project_UMNRadio
   ```
3. Install dependency:
   ```bash
   npm run install-all
   ```
4. Jalankan proyek:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:5173`.
6. Jika macOS meminta izin koneksi masuk untuk Node, pilih **Allow**.
7. Jika port sedang dipakai:
   ```bash
   lsof -i :5001
   kill -9 <PID>
   ```

#### Linux (Ubuntu, Debian, Fedora, Arch, dll.)

1. Install Node.js 18+ dengan package manager atau Node Version Manager (nvm). Contoh Ubuntu/Debian dengan NodeSource:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
2. Masuk ke folder proyek:
   ```bash
   cd path/to/project_UMNRadio
   ```
3. Install dependency:
   ```bash
   npm run install-all
   ```
4. Jalankan proyek:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:5173`.
6. Jika port sedang dipakai:
   ```bash
   lsof -i :5001
   kill -9 <PID>
   ```
7. Jika menggunakan firewall seperti `ufw`, izinkan port dev di jaringan lokal:
   ```bash
   sudo ufw allow 5173/tcp
   sudo ufw allow 5001/tcp
   ```

### 10. Uji di Perangkat Mobile dengan `--host`

Konfigurasi Vite sudah menggunakan `server.host: true`, sehingga dev server terbuka di jaringan lokal.

1. Pastikan komputer dan ponsel berada di **jaringan Wi-Fi yang sama**.
2. Jalankan proyek di komputer:
   ```bash
   npm run dev
   ```
3. Cari alamat IP lokal komputer:
   - **macOS:** `ipconfig getifaddr en0` (atau `en1` untuk beberapa konfigurasi Wi-Fi)
   - **Linux:** `hostname -I`
   - **Windows:** jalankan `ipconfig` dan lihat IPv4 adapter Wi-Fi
4. Di ponsel, buka:
   ```text
   http://<IP_LOKAL_ANDA>:5173
   ```
   Contoh: `http://192.168.1.20:5173`
5. Ponsel mengakses Vite di port `5173`. Vite mem-proxy panggilan `/api` ke `localhost:5001` **di komputer Anda**, jadi backend tidak perlu dibuka terpisah.

Jika halaman tidak terbuka:

- Pastikan kedua perangkat berada di jaringan yang sama (bukan guest network dengan client isolation).
- Izinkan Node.js melewati firewall pada jaringan privat/lokal.
- Pastikan server berjalan di port `5001`.
- Coba alamat IP lain jika komputer memiliki beberapa adapter jaringan.
- Jika tetap ingin menjalankan flag secara manual:
  ```bash
  npm --prefix client run dev -- --host
  ```

### 11. Catatan Deployment

`vercel.json` di root dikonfigurasi untuk:

- Build `server/index.js` sebagai Vercel serverless function.
- Meneruskan request `/api/(.*)` ke `server/index.js`.
- Build aplikasi Vite dari `client/package.json` dengan `distDir: "dist"`.
- Menyajikan aset statis lewat filesystem handler dan fallback ke `/index.html` untuk route client-side.

Deploy menggunakan Vercel CLI atau dengan mengimpor repositori ke Vercel. Demo ini tidak memerlukan environment variable apa pun.

---

### Quick Commands / Perintah Cepat

```bash
npm run install-all   # Install all dependencies
npm run dev           # Run server + client together
npm run server        # Run Express API only (port 5001)
npm run client        # Run Vite frontend only (port 5173)
npm --prefix client run build   # Production build for the frontend
```

Built with care for campus radio, student stories, and very good playlists.
