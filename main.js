const reader = document.getElementById('sutra-reader');
const panelContent = document.getElementById('panel-content');
const panelHint = document.querySelector('.panel-hint');

let activeBlock = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function translateType(type) {
  const map = {
    prefix: '前綴',
    root: '字根',
    suffix: '後綴',
    component: '複合詞',
    particle: '語氣詞',
    noun: '名詞',
    verb: '動詞',
    pronoun: '代詞',
    negation: '否定詞',
    indeclinable: '不變詞',
  };
  return map[type] || type;
}

function renderComponents(components) {
  panelHint.style.display = 'none';
  panelContent.innerHTML = components
    .map(
      (c) => `
    <div class="component-row">
      <span class="component-type">${escapeHtml(translateType(c.type))}</span>
      <span class="component-value${c.type === 'root' ? ' is-root' : ''}">${escapeHtml(c.value)}</span>
      <span class="component-meaning">${escapeHtml(c.meaning)}</span>
      ${c.note ? `<p class="component-note">${escapeHtml(c.note)}</p>` : ''}
    </div>`
    )
    .join('');
}

function renderWords(sentences) {
  sentences.forEach((sentence) => {
    sentence.words.forEach((word) => {
      const block = document.createElement('div');
      const classes = ['word-block'];
      if (word.is_high_freq) classes.push('high-freq-word');
      block.className = classes.join(' ');
      block.setAttribute('role', 'button');
      block.setAttribute('tabindex', '0');
      block.setAttribute('aria-label', `${word.iast}: ${word.translation}`);
      block.innerHTML = `
        ${word.is_high_freq ? '<span class="hf-star" aria-hidden="true">★</span>' : ''}
        <span class="word-devanagari">${escapeHtml(word.devanagari)}</span>
        <span class="word-iast">${escapeHtml(word.iast)}</span>
        <span class="word-translation">${escapeHtml(word.translation)}</span>
      `;

      const activate = () => {
        if (activeBlock) activeBlock.classList.remove('active');
        block.classList.add('active');
        activeBlock = block;
        renderComponents(word.components);
      };

      block.addEventListener('click', activate);
      block.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });

      reader.appendChild(block);
    });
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
