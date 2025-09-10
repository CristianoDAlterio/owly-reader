# 📚 Owly — Book Explorer

**Owly — Book Explorer** è una web app sviluppata in **JavaScript vanilla** con **Webpack + SCSS**.  
L’app incentiva la lettura integrando le API di [Open Library](https://openlibrary.org/developers/api):  
permette di cercare libri per **categoria**, visualizzare **titolo + autori** e, al click, la **descrizione completa**.

🌍 Online demo: [owly-reader.web.app](https://owly-reader.web.app/#)  
📦 Codice sorgente: [github.com/CristianoDAlterio/owly-reader](https://github.com/CristianoDAlterio/owly-reader)

---

## 🚀 Funzionalità principali
- 🔎 Ricerca libri per categoria (es. `fantasy`, `history`, `science`)
- 📖 Lista con titolo + autori
- ℹ️ Al click → dettagli con descrizione completa
- ⏳ Skeleton loader nei risultati + spinner nei dettagli
- 💾 Salvataggio ultima ricerca con **localStorage**
- ⌨️ Scorciatoie da tastiera:
  - **Enter** → cerca
  - **Esc** → pulisce input, risultati e dettagli
- 🖼️ **Header** sticky, **footer fisso** con icone social (SVG)
- 🎨 UI responsive con SCSS, dark theme e alto contrasto
- ♿ Accessibilità:
  - ARIA live regions
  - focus visibile
  - skip link per navigazione tastiera

---

## ✅ Requisiti coperti

| Requisito | Stato |
|-----------|-------|
| Textbox stile “Google” + pulsante | ✅ |
| Chiamata API `subjects/{categoria}.json` | ✅ (`fetchBySubject()` con Axios) |
| Visualizzare **titolo + autori** | ✅ con fallback |
| Click su libro → descrizione | ✅ (`fetchWorkDetails()` con parsing robusto) |
| Separazione file (HTML / JS / CSS / assets) | ✅ (`public/`, `src/`) |
| Uso Webpack | ✅ (`webpack.config.js` con loaders SCSS, asset, HtmlWebpackPlugin, dotenv) |
| Uso Environment Variables | ✅ (dotenv-webpack con `API_BASE`) |
| Uso libreria esterna | ✅ Axios (Lodash opzionale) |
| Uso SCSS | ✅ `src/styles/main.scss` |
| Funzionalità extra | ✅ skeleton, spinner, a11y, footer fisso, localStorage |

---

## 🛠️ Stack Tecnologico
- **JavaScript (ES6+)**
- **Webpack 5**
  - `style-loader`, `css-loader`, `sass-loader`
  - asset/resource per immagini
  - `HtmlWebpackPlugin`
  - `dotenv-webpack`
- **Axios** (API calls)
- **SCSS** (stili responsive, dark theme)
- **LocalStorage** (ultima ricerca)

---

## 📂 Struttura del progetto
```
owly-reader/
├─ public/
│  └─ index.html
├─ src/
│  ├─ api/
│  │   └─ openLibrary.js
│  ├─ assets/
│  │   └─ img/
│  │       ├─ favicon.svg
│  │       └─ logo-owly.svg
│  ├─ styles/
│  │   └─ main.scss
│  ├─ utils/
│  │   └─ dom.js
│  └─ index.js
├─ package.json
├─ webpack.config.js
├─ .gitignore
└─ README.md
```

---

## ⚙️ Installazione & Avvio

Clona la repo:
```bash
git clone https://github.com/CristianoDAlterio/owly-reader.git
cd owly-reader
```

Installa le dipendenze:
```bash
npm install
```

Avvia in sviluppo:
```bash
npm run dev
```
👉 disponibile su `http://localhost:5173`

Build per la produzione:
```bash
npm run build
```
👉 output in `dist/`

---

## 🌐 Deploy su Firebase
Ogni volta che modifichi il progetto:
```bash
git add .
git commit -m "update: nuova funzionalità"
git push
npm run build
firebase deploy
```

---

## 🌐 API usate
- **Categorie libri:**  
  `https://openlibrary.org/subjects/{categoria}.json?limit=20`
- **Dettagli libro:**  
  `https://openlibrary.org/works/{workKey}.json`

---

## 📝 Note tecniche
- **Webpack**: gestisce build, SCSS, asset e ottimizzazione.
- **localStorage**: salva/ripristina l’ultima categoria cercata (feature documentata).
- **Scroll**: `scrollIntoView({ block: 'nearest' })` → scroll gentile sui dettagli.
- **Footer fisso**: aggiunto `padding-bottom` al `body` per evitare che copra i contenuti.

---

## 🚧 Evoluzioni future
- ⭐ Preferiti utente
- 📷 Copertine libri (quando disponibili via API)
- 🌗 Tema light/dark
- 🌍 Localizzazione multilingua
- 🔐 Autenticazione e profili

---

## 🎨 Branding

Logo ufficiale Owly:  
<img src="src/assets/img/logo-owly.svg" alt="Owly Logo" width="150" />

Favicon:  
<img src="src/assets/img/favicon.svg" alt="Owly Favicon" width="50" />

---

## 📄 Licenza
Progetto sviluppato per scopi didattici.  
© 2025 — Cristiano D’Alterio, Team Owly
