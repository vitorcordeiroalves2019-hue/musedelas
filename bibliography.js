(() => {
  const container = document.getElementById('bibliography-list');
  const lang = () => window.MuseDelas?.getLanguage() || 'pt';
  const text = (pt, en) => window.MuseDelas?.text(pt, en) || pt;
  function render() {
    container.replaceChildren();
    (window.MUSEDELAS_DATA || []).forEach((room, index) => {
      const section = document.createElement('section'); section.className = 'bibliography-group';
      const heading = document.createElement('h3'); heading.textContent = `${String(index + 1).padStart(2,'0')} · ${lang() === 'en' ? room.nameEn : room.name}`;
      const list = document.createElement('ol');
      room.people.forEach((person) => {
        const item = document.createElement('li'); item.id = person.id;
        const name = document.createElement('strong'); name.textContent = person.name;
        const link = document.createElement('a'); link.href = person.source; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = text('Consultar fonte ↗', 'Open source ↗');
        const category = document.createElement('span'); category.className = 'source-domain';
        try { category.textContent = new URL(person.source).hostname.replace(/^www\./, ''); } catch { category.textContent = ''; }
        item.append(name, link, category); list.appendChild(item);
      });
      section.append(heading, list); container.appendChild(section);
    });
  }
  render();
  window.addEventListener('musedelas:languagechange', render);
})();
