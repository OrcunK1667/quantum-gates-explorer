# Quantum Gates Explorer

**🇹🇷 Türkçe** | **🇬🇧 English**

[Live Demo](https://quantum-gates-explorer.vercel.app)

Tek kübit kuantum kapılarını görsel, sezgisel ve interaktif olarak öğreten, Türkçe ve İngilizce (`TR | EN`) dil destekli modern bir web uygulaması.  
A modern, bilingual (`TR | EN`) interactive web app for learning single-qubit quantum gates visually through an animated Bloch sphere, live math, and Python code generation.

---

## 🇹🇷 Türkçe

### Özellikler
- **Tek Kübit Simülatörü & 3B Bloch Küresi:** `X`, `Y`, `Z`, `H`, `S`, `T` kapılarına tıkladığınızda durum vektörü özel 3B SVG Bloch küresi üzerinde gerçek dönme ekseni etrafında animasyonla döner. Küre fareyle sürüklenerek döndürülebilir.
- **Matematik & Olasılık Paneli:** Seçili kapının 2×2 üniter matrisini, canlı durum vektörünü (`|ψ⟩ = α|0⟩ + β|1⟩`) ve ölçüm olasılıklarını (`P(|0⟩)`, `P(|1⟩)`) yüzde olarak anlık gösterir.
- **Basit Devre Oluşturucu & Kod Üretici:** Eklenen kapılar tek kübitlik devre telinde sıraya dizilir ve karşılık gelen **Qiskit** ve **Cirq** Python kodları kopyalanabilir şekilde üretilir.
- **Kısa Öğrenme Kartları:** Her kapının ne yaptığını 1-2 cümleyle sade bir dille açıklar.
- **Tam Çift Dil Desteği (`TR | EN`):** Sağ üstteki tek tıkla çalışan geçiş düğmesi tüm arayüz metinlerini, araç ipuçlarını ve kart açıklamalarını `src/i18n/translations.ts` üzerinden anında günceller.
- **Koyu Tema Tasarım:** Mor ve eflatun vurgulu modern karanlık arayüz.

### Kurulum ve Çalıştırma
```bash
git clone https://github.com/OrcunK1667/quantum-gates-explorer.git
cd quantum-gates-explorer
npm install
npm run dev
```

Üretim derlemesi için:
```bash
npm run build
npm run preview
```

### Teknoloji Yığını
- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS**
- **Lucide React** (ikonlar)
- Saf TypeScript kuantum simülasyon motoru (`src/quantum/`)

---

## 🇬🇧 English

### Features
- **Single-Qubit Simulator & 3D Bloch Sphere:** Click `X`, `Y`, `Z`, `H`, `S`, or `T` gates to animate the state vector rotating around its exact axis on a custom draggable 3D SVG Bloch sphere.
- **Math & Probability Panel:** Displays the inspected gate's 2×2 unitary matrix, live state vector (`|ψ⟩ = α|0⟩ + β|1⟩`), and real-time measurement probabilities (`P(|0⟩)`, `P(|1⟩)`).
- **Circuit Builder & Code Generator:** Automatically lines up applied gates on a single-qubit quantum wire and generates copyable **Qiskit** and **Cirq** Python code.
- **Quick Learning Cards:** Concise 1–2 sentence plain-language explanations for every gate.
- **Full Bilingual Support (`TR | EN`):** One-click toggle in the top-right header powered by a centralized translation file (`src/i18n/translations.ts`).
- **Dark Mode UI:** Clean dark interface with purple and magenta accents.

### Getting Started
```bash
git clone https://github.com/OrcunK1667/quantum-gates-explorer.git
cd quantum-gates-explorer
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

### Tech Stack
- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS**
- **Lucide React**
- Pure TypeScript quantum simulation engine (`src/quantum/`)

---

## License / Lisans
MIT License — see [LICENSE](./LICENSE).
