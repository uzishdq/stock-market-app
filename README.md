# 📈 Stock Market App

> ⚠️ **Catatan Penting:**  
> Aplikasi ini masih dalam tahap pengembangan.  
> Beberapa fitur seperti integrasi **Gemini AI** dan **Inngest queue event** belum sepenuhnya berjalan stabil.  
> Harap gunakan hanya untuk keperluan testing atau pengembangan awal.

---

## 🚀 Overview

**Stock Market App** adalah aplikasi web yang membantu pengguna memantau pasar saham, mendapatkan rekomendasi saham, dan menerima notifikasi personal melalui email.  
Aplikasi ini dibangun menggunakan **Next.js 15** dengan arsitektur modern berbasis server actions, queue processing, dan AI integration.

---

## 🧠 Fitur Utama

- 📊 **Stock Market Widget** – Menampilkan data pasar saham langsung dari **TradingView**.
- 🤖 **AI Stock Recommendation** – Menggunakan **Gemini AI** untuk memberikan insight & rekomendasi saham.
- 📬 **Email Notification** – Mengirimkan email personal (misal rekomendasi saham atau ucapan selamat datang) melalui **Nodemailer**.
- 🔐 **Authentication System** – Login & register aman menggunakan **Better Auth**.
- 🧩 **Queue & Automation** – Menggunakan **Inngest** untuk menangani event seperti pengiriman email otomatis.
- 🧾 **Database Management** – Menggunakan **Mongoose (MongoDB)** untuk penyimpanan data user dan preferensi investasi.
- 🎨 **UI Modern & Modular** – Dibangun dengan **ShadCN UI** + **React Hook Form** untuk UX yang elegan dan terstruktur.

---

## 🛠️ Tech Stack

| Layer             | Teknologi                                     |
| ----------------- | --------------------------------------------- |
| **Frontend**      | Next.js 15, React 19, ShadCN UI, Tailwind CSS |
| **Auth**          | Better Auth                                   |
| **Database**      | MongoDB + Mongoose                            |
| **AI**            | Google Gemini API (via Inngest `step.ai`)     |
| **Email**         | Nodemailer (SMTP / App Password / Gmail)      |
| **Queue & Cron**  | Inngest                                       |
| **Form Handling** | React Hook Form + Zod                         |

---

## ⚙️ Instalasi & Setup

### Setup .env

```bash

# .env
NODE_ENV = 'development'
NEXT_PUBLIC_URL = https://localhost:3000
DATABASE_URL = "mongodb+srv://..."

BETTER_AUTH_SECRET = "your_auth_secret"

GEMINI_API_KEY = "your_gemini_api_key"

NODEMAILER_EMAIL = "youremail@gmail.com"
NODEMAILER_PASSWORD = "your_app_password"

```

### Clone Repository

```bash
git clone https://github.com/yourusername/stock-market-app.git

cd stock-market-app

npm install

npm run dev

```
