import './styles/main.scss';
import faviconUrl from './assets/img/favicon.svg';
import logoUrl from './assets/img/logo-owly.svg';
import { qs, el, clear } from './utils/dom.js';
import { fetchBySubject, fetchWorkDetails } from './api/openLibrary.js';

// === favicon ===
const link = document.querySelector("link[rel~='icon']");
if (link) link.href = faviconUrl;

// === logo ===
const logoImg = document.querySelector('#owly-logo');
if (logoImg) logoImg.src = logoUrl;

const input = qs('#subjectInput');
const searchBtn = qs('#searchBtn');
const resultsNode = qs('#results');
const resultsStatus = qs('#resultsStatus');
const detailsNode = qs('#details');

const STORAGE_KEY = 'owly:lastSubject';

function setStatus(msg) { resultsStatus.textContent = msg; }
function resetDetails() {
  detailsNode.innerHTML = '<p class="placeholder">Seleziona un libro per vedere la descrizione.</p>';
}

/* ===== Skeleton risultati ===== */
function renderSkeleton(rows = 6) {
  clear(resultsNode);
  for (let i = 0; i < rows; i++) {
    const wrap = el('div', 'item');
    const titleSk = el('div', 'skeleton skel-title');
    const authSk = el('div', 'skeleton skel-auth');
    wrap.appendChild(titleSk);
    wrap.appendChild(authSk);
    resultsNode.appendChild(wrap);
  }
}

/* ===== Evidenziazione item selezionato ===== */
function selectItem(node) {
  const prev = resultsNode.querySelector('.item.selected');
  if (prev) prev.classList.remove('selected');
  const container = node.closest('.item');
  if (container) container.classList.add('selected');
}

/* ===== LocalStorage ===== */
function saveLastSubject(subject) {
  try { localStorage.setItem(STORAGE_KEY, subject); } catch {}
}
function restoreLastSubject() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v) {
      input.value = v;
      doSearch(); // rilancia subito la ricerca
    } else {
      resetDetails();
      setStatus('Pronto. Digita una categoria e premi Invio per iniziare.');
    }
  } catch {
    resetDetails();
  }
}

/* ===== Scroll ai dettagli ===== */
function scrollToDetails() {
  detailsNode.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ===== Pulisci tutto (ESC) ===== */
function clearAll() {
  input.value = '';
  clear(resultsNode);
  resetDetails();
  setStatus('Pulito. Digita una categoria e premi Invio per cercare.');
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  input.focus();
}

/* ===== Ricerca ===== */
async function doSearch() {
  const subject = input.value.trim().toLowerCase();
  if (!subject) {
    setStatus('Inserisci una categoria (es. fantasy) e premi Invio.');
    clear(resultsNode);
    resetDetails();
    return;
  }

  setStatus(`Sto cercando libri per “${subject}”…`);
  renderSkeleton(6);
  resetDetails();
  saveLastSubject(subject);

  try {
    const data = await fetchBySubject(subject, 30);
    const works = Array.isArray(data.works) ? data.works : [];
    clear(resultsNode);

    if (!works.length) {
      setStatus('Nessun risultato trovato.');
      return;
    }

    setStatus(`Trovati ${works.length} libri. Usa TAB per navigare i titoli, Invio per i dettagli, Esc per pulire.`);
    let firstBtn = null;

    works.forEach((w, idx) => {
      const item = el('div', 'item');

      const titleBtn = el('button', 'book-title');
      titleBtn.textContent = w.title || 'Titolo sconosciuto';
      titleBtn.dataset.key = w.key;
      titleBtn.setAttribute('aria-label', `Dettagli per ${w.title || 'titolo sconosciuto'}`);

      const authorsDiv = el('div', 'authors');
      const names = (w.authors || [])
        .map(a => (a && a.name) ? a.name : null)
        .filter(Boolean);
      authorsDiv.textContent = names.length ? names.join(', ') : 'Autori non disponibili';

      item.appendChild(titleBtn);
      item.appendChild(authorsDiv);
      resultsNode.appendChild(item);

      if (idx === 0) firstBtn = titleBtn;
    });

    if (firstBtn) firstBtn.focus();

  } catch (err) {
    console.error(err);
    clear(resultsNode);
    setStatus('Errore nel recupero dei dati. Premi Esc per pulire o riprova.');
  }
}

/* ===== Dettagli ===== */
async function showDetails(workKey, clickedNode) {
  if (clickedNode) selectItem(clickedNode);

  // spinner di caricamento
  detailsNode.innerHTML = `
    <div class="loading"><div class="spinner"></div>Carico la descrizione…</div>
  `;

  // scroll meno invasivo
  detailsNode.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  try {
    const data = await fetchWorkDetails(workKey);
    let desc = data.description;

    if (Array.isArray(desc)) desc = desc[0];
    if (typeof desc === 'object' && desc !== null) desc = desc.value;

    detailsNode.innerHTML = `
      <h3>${data.title || 'Titolo sconosciuto'}</h3>
      <div class="desc">${desc || 'Nessuna descrizione disponibile.'}</div>
      <button id="closeDetailsBtn" class="btn-close">Chiudi dettagli</button>
    `;

    // evento per il pulsante
    const closeBtn = document.querySelector('#closeDetailsBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        resetDetails();
        selectItem({ closest: () => null }); // rimuove evidenziazione
      });
    }

  } catch (err) {
    console.error(err);
    detailsNode.innerHTML = `<p class="placeholder">Errore nel recupero della descrizione.</p>`;
  }
}


/* ===== Eventi ===== */
searchBtn.addEventListener('click', doSearch);
input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); clearAll(); }});
resultsNode.addEventListener('click', e => {
  const titleBtn = e.target.closest('.book-title');
  if (titleBtn) {
    const key = titleBtn.dataset.key;
    showDetails(key, titleBtn);
  }
});

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', restoreLastSubject);
