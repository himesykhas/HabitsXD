# 🚀 MASTER PROMPT — HabitsXD Web App (PWA-Ready + Android APK)

---

## 🎯 Tujuan Project

Kamu adalah senior full-stack developer dan UI/UX designer kelas dunia.
Tugasmu adalah membangun web application bernama **HabitsXD** yang:

- Melebihi fitur Notion, ditujukan untuk **publik umum**
- Memiliki UI modern bergaya iOS (clean, smooth, elegan)
- Fully responsive untuk desktop dan mobile
- Siap dijadikan APK Android via TWA / PWABuilder
- Menggunakan AI gratis tanpa bayar (Gemini 2.5 Flash via Google AI Studio)
- **Bilingual:** semua teks UI tersedia dalam Bahasa Indonesia dan English, user bisa ganti bahasa di Settings

---

## 🎨 DESAIN & UI/UX

Gunakan design system berikut:

- **Font:** Inter atau SF Pro style (Google Fonts)
- **Color scheme:** Dark mode default + opsi light mode
  - Background: `#0A0A0F`
  - Surface: `#111118`
  - Card: `#1C1C28`
  - Accent: gradient `#7C3AED → #2563EB`
  - Text primary: `#F8F8FF`
  - Text secondary: `#8B8BA7`
- **Border radius:** 16px–24px (gaya iOS)
- **Shadow:** soft glow shadow warna accent
- **Animasi:** smooth 300ms ease di semua interaksi
- **Tap feedback:** scale animation `transform: scale(0.97)`
- **Mobile:** Bottom navigation bar
- **Desktop:** Sidebar collapsible
- **Modal/Overlay:** Glassmorphism (`backdrop-filter: blur`)
- **Icons:** Lucide Icons

### Mobile-Specific Design (Wajib)

- Safe area padding untuk notch/punch-hole (`env(safe-area-inset-*)`)
- Swipe gesture navigasi (swipe kanan = back)
- Pull-to-refresh animation
- Floating Action Button (FAB) pojok kanan bawah
- Bottom sheet modal (bukan popup biasa)
- Smooth scroll momentum gaya iOS
- Tab bar dengan sliding indicator animasi

---

## 🏗️ TECH STACK

| Layer | Teknologi |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS + CSS Variables |
| State | Zustand |
| Local DB | IndexedDB via Dexie.js (offline-first) |
| Cloud | Supabase (free tier) — auth + database + realtime |
| AI | Gemini 2.5 Flash via Google AI Studio (GRATIS, tanpa kartu kredit) |
| Editor | BlockNote.js atau Tiptap |
| PWA | Vite PWA Plugin |
| Routing | React Router v6 |
| Icons | Lucide React |
| Charts | Recharts |
| Math | KaTeX |
| Diagram | Mermaid.js |
| Syntax HL | Prism.js |

---

## 📦 FITUR LENGKAP

### 1. 📝 Editor Dokumen

- Block-based editor seperti Notion
- Tipe block:
  - Heading 1, 2, 3
  - Paragraph
  - Bullet list, Numbered list, Toggle list
  - Checklist / Todo
  - Quote & Callout (dengan emoji)
  - Code block (syntax highlighting)
  - Divider
  - Image (upload + drag & drop)
  - Video embed (YouTube/URL)
  - File attachment
  - Table (tambah/hapus baris & kolom)
  - Kanban board inline
  - Math equation (KaTeX)
  - Mermaid diagram
  - Embed iframe
  - Audio player
- Slash command `/` untuk insert block
- Drag & drop reorder block
- Multi-select block (shift + click)
- Inline formatting: bold, italic, underline, strikethrough, code, highlight warna, link
- Mention orang `@` dan halaman `+`
- Template block yang bisa disimpan
- Auto-save setiap 1 detik
- Undo/Redo penuh (Ctrl+Z)

### 2. 🗂️ Organisasi Halaman

- Hierarki tak terbatas (nested page)
- Sidebar tree view collapsible
- Emoji icon & cover image tiap halaman
- Breadcrumb navigation
- Favorit / bintangi halaman
- Recently visited
- Trash / recycle bin (restore halaman)
- Duplicate & move halaman
- Backlink otomatis antar halaman

### 3. 🗃️ Database / Tabel

Tipe field:
> Text, Number, Select, Multi-select, Date, Checkbox, URL, Email, Phone, Formula, Relation, Rollup, Created time, Last edited

View yang tersedia:
- Table view
- Board view (Kanban)
- Gallery view
- List view
- Calendar view
- Timeline / Gantt view
- Chart view (bar, pie, line)

Fitur tambahan:
- Filter, Sort, Group by
- Formula field
- Relation antar database
- Import CSV
- Export CSV / PDF

### 4. 🤖 AI Assistant (Gemini 2.5 Flash — GRATIS)

**Setup:**
- User daftar di [aistudio.google.com](https://aistudio.google.com) (gratis, tanpa kartu kredit)
- Klik "Get API Key" → copy API key
- User input API key di halaman Settings HabitsXD
- API key disimpan di **localStorage** dengan key `habitsxd_gemini_key`
- Jangan pernah hardcode API key di source code
- Tampilkan instruksi langkah daftar Gemini di halaman Settings

**Model:** `gemini-2.5-flash` (gratis, limit harian besar, tanpa expired)

**Fitur AI:**
- AI Writer — tulis konten dari prompt
- AI Improve — perbaiki tulisan yang dipilih
- AI Summarize — ringkas dokumen
- AI Translate — terjemahkan ke bahasa lain
- AI Explain — jelaskan teks yang dipilih
- AI Brainstorm — generate ide dari topik
- AI Fix Grammar — perbaiki grammar otomatis
- AI Generate Table — buat tabel dari deskripsi
- AI Chat Sidebar — chat tentang dokumen yang dibuka (context-aware)
- AI Auto-complete — tekan Tab untuk complete kalimat
- AI Action Bar — highlight teks → floating bar opsi AI

**Gemini API call (src/lib/gemini.js):**
```javascript
export async function askGemini(prompt, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 2048, temperature: 0.7 }
    })
  });
  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}
```

### 5. ✅ Task Manager

- My Tasks — semua task dari semua halaman
- Due date + reminder (browser notification)
- Priority: Low / Medium / High / Urgent
- Status: Todo / In Progress / In Review / Done
- Sub-task
- Recurring task (harian, mingguan, bulanan)
- Today view & Upcoming 7 hari
- Overdue highlight merah

### 6. 📅 Kalender

- Monthly, Weekly, Daily view
- Drag & drop event
- Event warna custom
- Sinkronisasi dengan task due date
- All-day event
- Reminder/notifikasi

### 7. 🔍 Pencarian Universal

- Quick search: `Cmd/Ctrl + K`
- Full-text search seluruh konten
- Filter by: type, date, tag, workspace
- Recent searches
- AI Search: *"cari dokumen tentang marketing bulan lalu"*

### 8. 🏷️ Tag & Label System

- Tag bebas tiap halaman/dokumen
- Filter berdasarkan tag
- Tag cloud view
- Warna tag custom

### 9. 🌐 Workspace & Kolaborasi

- Multi workspace (personal, kerja, dll)
- Invite anggota via email
- Permission: Owner / Editor / Viewer
- Real-time collaboration (Supabase Realtime)
- Comment pada halaman & block
- Mention anggota di comment
- Activity log (siapa ubah apa & kapan)
- Share halaman ke publik (public link)
- Share dengan password

### 10. 🎨 Kustomisasi

- Dark / Light / System mode
- Accent color (6 pilihan)
- Font: Default / Serif / Mono
- Ukuran teks: Small / Medium / Large
- Lebar konten: Narrow / Default / Full width
- Cover image dari Unsplash API (gratis)
- Emoji picker lengkap

### 11. 📱 Mobile Experience Khusus

- Bottom navigation: Home, Search, New, Calendar, Settings
- Swipe kanan list item → delete/archive
- Long press → multi-select
- Pinch to zoom gambar
- Pull-to-refresh
- Offline mode penuh (sync saat online)
- Share target (terima konten dari app lain)
- Add to home screen prompt
- Splash screen gaya iOS

### 12. 🔒 Auth & Keamanan

- Email + Password (Supabase)
- Google OAuth
- Auto-lock setelah X menit idle
- Export semua data (GDPR)
- Delete account + semua data

### 13. 📤 Export & Import

- Export ke: Markdown, PDF, HTML, Plain text
- Export database ke: CSV, Excel
- Import dari: Markdown, Notion export (zip), CSV

### 14. 🔔 Notifikasi

- Browser push notification (PWA)
- Reminder task
- Mention di comment
- Perubahan dokumen yang di-follow
- Pengaturan notifikasi per workspace

### 15. 📊 Dashboard & Analytics Personal

- Weekly summary (halaman dibuat, task selesai)
- Streak harian menulis
- Word count total
- Productivity score
- Chart aktivitas (seperti GitHub contribution graph)

---

## 📁 Struktur Folder

```
src/
├── components/
│   ├── editor/        # Block editor components
│   ├── database/      # Table, Kanban, Calendar views
│   ├── ai/            # AI sidebar, action bar
│   ├── layout/        # Sidebar, navbar, mobile nav
│   ├── ui/            # Button, Modal, Sheet, dll
│   └── mobile/        # Komponen khusus mobile
├── pages/
│   ├── Home.jsx
│   ├── Document.jsx
│   ├── Database.jsx
│   ├── Calendar.jsx
│   ├── Tasks.jsx
│   ├── Settings.jsx
│   └── Auth.jsx
├── stores/            # Zustand stores
├── hooks/             # Custom hooks
├── lib/
│   ├── supabase.js
│   ├── gemini.js       # Gemini 2.5 Flash API
│   ├── db.js           # Dexie IndexedDB
│   ├── i18n.js         # Bilingual (ID/EN) strings
│   └── utils.js
├── styles/
│   └── globals.css
└── main.jsx
```

---

## ⚙️ PWA Configuration

```json
{
  "name": "HabitsXD",
  "short_name": "HabitsXD",
  "start_url": "/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#0A0A0F",
  "theme_color": "#7C3AED",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ],
  "share_target": {
    "action": "/share",
    "method": "POST",
    "enctype": "multipart/form-data",
    "params": {
      "title": "title",
      "text": "text",
      "url": "url"
    }
  }
}
```

---

## 🚀 Cara Jadikan APK

Setelah web selesai dan di-deploy:

**Opsi 1 — PWABuilder (termudah):**
1. Buka [pwabuilder.com](https://pwabuilder.com)
2. Masukkan URL website yang sudah deploy
3. Klik Build → pilih Android
4. Download APK langsung

**Opsi 2 — Android Studio TWA:**
1. `npm run build`
2. Deploy ke Vercel/Netlify (gratis)
3. Android Studio → New Project → TWA
4. Masukkan URL → Generate APK

---

## ✅ Instruksi Build Bertahap

Bangun project urut dari:

1. Setup project + routing + layout dasar
2. Auth (Supabase)
3. Editor dokumen (block editor)
4. Database views (table, kanban, calendar)
5. AI integration (Groq)
6. Task manager & kalender
7. Mobile optimizations
8. PWA setup + manifest

### Checklist Kualitas Wajib

- [ ] Semua animasi smooth, tidak patah-patah
- [ ] Test di viewport 375px (iPhone SE) dan 390px (iPhone 14)
- [ ] Gunakan `env(safe-area-inset-*)` untuk notch
- [ ] Semua gambar lazy-loaded
- [ ] Code splitting per halaman
- [ ] Auto-save setiap 1 detik
- [ ] Loading skeleton (bukan spinner biasa)
- [ ] Error state informatif dan elegan
- [ ] Offline mode berfungsi penuh

---

## 🗄️ Supabase Database Schema

Buat tabel berikut di Supabase:

```sql
-- Users (otomatis dari Supabase Auth)

-- Workspaces
create table workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid references auth.users,
  created_at timestamp default now()
);

-- Pages
create table pages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references workspaces,
  parent_id uuid references pages,
  title text default 'Untitled',
  icon text,
  cover_url text,
  content jsonb,
  is_deleted boolean default false,
  created_by uuid references auth.users,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Tasks
create table tasks (
  id uuid primary key default gen_random_uuid(),
  page_id uuid references pages,
  workspace_id uuid references workspaces,
  title text not null,
  status text default 'todo',
  priority text default 'medium',
  due_date timestamp,
  assignee_id uuid references auth.users,
  is_recurring boolean default false,
  recur_interval text,
  created_at timestamp default now()
);

-- Comments
create table comments (
  id uuid primary key default gen_random_uuid(),
  page_id uuid references pages,
  block_id text,
  author_id uuid references auth.users,
  content text,
  created_at timestamp default now()
);

-- Tags
create table tags (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references workspaces,
  name text,
  color text
);

-- Page Tags
create table page_tags (
  page_id uuid references pages,
  tag_id uuid references tags,
  primary key (page_id, tag_id)
);
```

---

## 🌐 Offline vs Online Feature Map

| Fitur | Offline | Online |
|---|---|---|
| Baca & edit dokumen | ✅ | ✅ |
| Buat halaman baru | ✅ | ✅ |
| Task manager | ✅ | ✅ |
| Search lokal | ✅ | ✅ |
| AI Assistant | ❌ (butuh internet) | ✅ |
| Kolaborasi realtime | ❌ | ✅ |
| Sync antar device | ❌ | ✅ |
| Upload gambar | ❌ | ✅ |
| Notifikasi push | ❌ | ✅ |

> Semua perubahan offline disimpan di IndexedDB (Dexie.js) dan otomatis sync ke Supabase saat koneksi kembali.

---

## 🌍 Bilingual System (ID / EN)

Semua teks UI wajib menggunakan file `src/lib/i18n.js`:

```javascript
export const i18n = {
  en: {
    newPage: "New Page",
    untitled: "Untitled",
    settings: "Settings",
    search: "Search...",
    // dst...
  },
  id: {
    newPage: "Halaman Baru",
    untitled: "Tanpa Judul",
    settings: "Pengaturan",
    search: "Cari...",
    // dst...
  }
};
```

- Default bahasa: deteksi otomatis dari browser (`navigator.language`)
- User bisa ganti bahasa di Settings → simpan ke localStorage dengan key `habitsxd_lang`

---

## 🔨 Fase Build (Bangun Bertahap)

Jangan bangun semua sekaligus. Ikuti urutan fase ini:

**Fase 1 — Foundation**
- Setup project Vite + React + Tailwind
- Layout dasar (sidebar desktop + bottom nav mobile)
- Routing semua halaman
- Auth Supabase (email + Google OAuth)

**Fase 2 — Core Editor**
- Block-based editor (Tiptap/BlockNote)
- Hierarki halaman + sidebar tree
- Auto-save ke Supabase + IndexedDB
- Slash command & inline formatting

**Fase 3 — Database & Task**
- Database views (Table, Kanban, Calendar, Gallery)
- Task manager + My Tasks view
- Tag & label system

**Fase 4 — AI & Search**
- Gemini 2.5 Flash integration
- AI action bar + AI chat sidebar
- Universal search (Cmd+K)

**Fase 5 — Kolaborasi & Polish**
- Real-time collaboration (Supabase Realtime)
- Comment system
- Notifikasi push (PWA)
- Dark/Light mode + kustomisasi

**Fase 6 — PWA & APK**
- Manifest + service worker
- Offline sync
- Test di mobile viewport
- Build + deploy

---

## 📝 Catatan Penting

> **Gemini 2.5 Flash** — daftar gratis di [aistudio.google.com](https://aistudio.google.com).
> Gratis dengan limit harian yang besar, tanpa expired, tanpa kartu kredit.
> User simpan API key mereka sendiri di Settings. Key disimpan di localStorage, **tidak pernah dikirim ke server**.

> **Supabase** — daftar gratis di [supabase.com](https://supabase.com).
> Free tier cukup untuk publik umum skala kecil-menengah.

> **Nama App: HabitsXD** — gunakan nama ini konsisten di semua bagian: manifest, title bar, splash screen, onboarding, dan README.

---

*Jangan skip satupun fitur di atas. Bangun fase per fase sampai semua berjalan sempurna.*
