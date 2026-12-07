(() => {
  const STORAGE = { lang: 'musedelas-language', theme: 'musedelas-theme', size: 'musedelas-text-size', font: 'musedelas-font' };
  const get = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
  const set = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  let language = get(STORAGE.lang, 'pt');
  const $ = (selector) => document.querySelector(selector);

  function translateStatic() {
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    document.querySelectorAll('[data-pt][data-en]').forEach((element) => {
      const value = element.dataset[language];
      if (value !== undefined) element.textContent = value;
    });
    const languageSelect = $('#language-select');
    if (languageSelect) languageSelect.value = language;
  }

  function applyPreferences() {
    const theme = get(STORAGE.theme, 'original');
    const size = get(STORAGE.size, 'normal');
    const font = get(STORAGE.font, 'default');
    document.body.classList.remove('theme-night', 'theme-contrast', 'text-large', 'font-serif');
    if (theme === 'night') document.body.classList.add('theme-night');
    if (theme === 'contrast') document.body.classList.add('theme-contrast');
    if (size === 'large') document.body.classList.add('text-large');
    if (font === 'serif') document.body.classList.add('font-serif');
    const themeSelect = $('#theme-select'); if (themeSelect) themeSelect.value = theme;
    const sizeSelect = $('#text-size-select'); if (sizeSelect) sizeSelect.value = size;
    const fontSelect = $('#font-select'); if (fontSelect) fontSelect.value = font;
  }

  function refreshLanguage() {
    translateStatic();
    window.dispatchEvent(new CustomEvent('musedelas:languagechange', { detail: { language } }));
  }

  function initializeControls() {
    const lang = $('#language-select');
    if (lang) lang.addEventListener('change', () => { language = lang.value === 'en' ? 'en' : 'pt'; set(STORAGE.lang, language); refreshLanguage(); });
    const theme = $('#theme-select');
    if (theme) theme.addEventListener('change', () => { set(STORAGE.theme, theme.value); applyPreferences(); });
    const size = $('#text-size-select');
    if (size) size.addEventListener('change', () => { set(STORAGE.size, size.value); applyPreferences(); });
    const font = $('#font-select');
    if (font) font.addEventListener('change', () => { set(STORAGE.font, font.value); applyPreferences(); });
    const reset = $('#reset-preferences');
    if (reset) reset.addEventListener('click', () => {
      [STORAGE.theme, STORAGE.size, STORAGE.font].forEach((key) => { try { localStorage.removeItem(key); } catch {} });
      applyPreferences();
    });
  }

  function loadWikipediaImage(img, name) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(name)}&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=800&format=json&origin=*`;
    fetch(url).then((response) => {
      if (!response.ok) throw new Error('Image request failed');
      return response.json();
    }).then((data) => {
      const pages = Object.values(data.query?.pages || {});
      const thumbnail = pages[0]?.thumbnail?.source;
      if (thumbnail) img.src = thumbnail;
      else throw new Error('No thumbnail');
    }).catch(() => {
      img.src = 'images/retrato-indisponivel.svg';
      img.alt = language === 'en' ? `Portrait unavailable: ${name}` : `Retrato indisponível: ${name}`;
    });
  }

  function configureImage(img, person) {
    img.alt = language === 'en' ? `Portrait of ${person.name}` : `Retrato de ${person.name}`;
    img.loading = 'lazy';
    if (!person.image) {
      img.src = 'images/retrato-indisponivel.svg';
      loadWikipediaImage(img, person.name);
      return;
    }
    img.onerror = () => {
      img.onerror = null;
      loadWikipediaImage(img, person.name);
    };
    img.src = person.image;
  }

  window.MuseDelas = {
    getLanguage: () => language,
    text: (pt, en) => language === 'en' ? en : pt,
    configureImage,
    refreshLanguage
  };

  applyPreferences();
  translateStatic();
  initializeControls();
})();
