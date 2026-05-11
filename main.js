const reader = document.getElementById('sutra-reader');
const panelContent = document.getElementById('panel-content');
const panelHint = document.getElementById('panel-hint');

let activeBlock = null;
let lang = 'en';
const allBlocks = [];

const i18n = {
  en: {
    subtitle:   'Heart Sutra — Word-by-Word Etymology',
    panelTitle: 'Root Analysis',
    panelHint:  'Click a word to see its etymology.',
    toggleBtn:  '繁中',
    types: {
      prefix: 'prefix', root: 'root', suffix: 'suffix',
      component: 'compound', particle: 'particle', noun: 'noun',
      verb: 'verb', pronoun: 'pronoun', negation: 'negation',
      indeclinable: 'indecl.',
    },
  },
  zh: {
    subtitle:   '心經 — 逐詞詞源解析',
    panelTitle: '字根分析',
    panelHint:  '點擊詞彙查看詞源',
    toggleBtn:  'EN',
    types: {
      prefix: '前綴', root: '字根', suffix: '後綴',
      component: '複合詞', particle: '語氣詞', noun: '名詞',
      verb: '動詞', pronoun: '代詞', negation: '否定詞',
      indeclinable: '不變詞',
    },
  },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function translateType(type) {
  return i18n[lang].types[type] || type;
}

function applyLang() {
  const t = i18n[lang];
  document.getElementById('subtitle').textContent    = t.subtitle;
  document.getElementById('panel-title').textContent = t.panelTitle;
  panelHint.textContent                              = t.panelHint;
  document.getElementById('lang-toggle').textContent = t.toggleBtn;
  reader.querySelectorAll('.word-block').forEach(block => {
    const w = block._word;
    block.querySelector('.word-translation').textContent = lang === 'zh' ? (w.translation_zh || w.translation) : w.translation;
  });
  if (activeBlock) renderWord(activeBlock._word);
}

function renderWord(word) {
  panelHint.style.display = 'none';

  // Word header
  const head = document.getElementById('panel-word-head');
  head.hidden = false;
  document.getElementById('pwh-devanagari').textContent = word.devanagari;
  document.getElementById('pwh-iast').textContent = word.iast;

  // Counter
  const idx = allBlocks.indexOf(activeBlock);
  document.getElementById('word-counter').textContent =
    idx >= 0 ? `${idx + 1} / ${allBlocks.length}` : '';

  let html = word.components
    .map(
      (c) => `
    <div class="component-row">
      <span class="component-type">${escapeHtml(translateType(c.type))}</span>
      <span class="component-value${c.type === 'root' ? ' is-root' : ''}">${escapeHtml(c.value)}</span>
      <span class="component-meaning">${escapeHtml(lang === 'zh' ? (c.meaning_zh || c.meaning) : c.meaning)}</span>
      ${c.note ? `<p class="component-note">${escapeHtml(c.note)}</p>` : ''}
    </div>`
    )
    .join('');
  if (word.sandhi_note) {
    html += `<div class="sandhi-note"><span class="sandhi-label">sandhi</span>${escapeHtml(word.sandhi_note)}</div>`;
  }
  panelContent.innerHTML = html;
}

function renderWords(sentences) {
  sentences.forEach((sentence) => {
    const group = document.createElement('div');
    group.className = 'sentence-group';

    const src = document.createElement('p');
    src.className = 'sentence-source';
    src.textContent = sentence.source;
    group.appendChild(src);

    const wordsRow = document.createElement('div');
    wordsRow.className = 'sentence-words';

    sentence.words.forEach((word) => {
      const block = document.createElement('div');
      const classes = ['word-block'];
      if (word.is_high_freq) classes.push('high-freq-word');
      if (word.sandhi_note) classes.push('has-sandhi');
      block.className = classes.join(' ');
      block.setAttribute('role', 'button');
      block.setAttribute('tabindex', '0');
      block.setAttribute('aria-label', `${word.iast}: ${word.translation}`);
      block._word = word;
      const displayTr = lang === 'zh' ? (word.translation_zh || word.translation) : word.translation;
      block.innerHTML = `
        ${word.is_high_freq ? '<span class="hf-star" aria-hidden="true">★</span>' : ''}
        <span class="word-devanagari">${escapeHtml(word.devanagari)}</span>
        <span class="word-iast">${escapeHtml(word.iast)}</span>
        <span class="word-translation">${escapeHtml(displayTr)}</span>
      `;

      const activate = () => {
        if (activeBlock) activeBlock.classList.remove('active');
        block.classList.add('active');
        activeBlock = block;
        renderWord(word);
      };

      block.addEventListener('click', activate);
      block.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });

      wordsRow.appendChild(block);
      allBlocks.push(block);
    });

    group.appendChild(wordsRow);
    reader.appendChild(group);
  });
}

fetch('./src/data/heart_sutra.json')
  .then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then(renderWords)
  .catch((err) => {
    reader.innerHTML = `<p style="color:#8B0000;padding:1rem">Error loading data: ${escapeHtml(err.message)}</p>`;
  });

document.getElementById('lang-toggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'zh' : 'en';
  applyLang();
});

document.getElementById('save-btn').addEventListener('click', () => {
  window.print();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  if (!allBlocks.length) return;
  e.preventDefault();
  const idx = activeBlock ? allBlocks.indexOf(activeBlock) : -1;
  let next;
  if (e.key === 'ArrowRight') {
    next = allBlocks[(idx + 1) % allBlocks.length];
  } else {
    next = allBlocks[(idx - 1 + allBlocks.length) % allBlocks.length];
  }
  next.click();
  next.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
