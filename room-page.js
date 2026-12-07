(() => {
  const id = document.body.dataset.room;
  const room = (window.MUSEDELAS_DATA || []).find((item) => item.id === id);
  if (!room) return;
  const container = document.getElementById('thematic-exhibits');
  const title = document.getElementById('thematic-title');
  const description = document.getElementById('thematic-description');
  const lang = () => window.MuseDelas?.getLanguage() || 'pt';
  const text = (pt, en) => window.MuseDelas?.text(pt, en) || pt;

  function render() {
    title.textContent = lang() === 'en' ? room.nameEn : room.name;
    description.textContent = lang() === 'en' ? room.descEn : room.desc;
    container.replaceChildren();
    room.people.forEach((person, index) => {
      const article = document.createElement('article'); article.className = 'exhibit thematic-exhibit';
      const img = document.createElement('img'); window.MuseDelas.configureImage(img, person);
      const title = document.createElement('h3'); title.textContent = person.name;
      const summary = document.createElement('p'); summary.textContent = lang() === 'en' ? person.descEn : person.desc;
      const detail = document.createElement('p'); detail.className = 'extended-description'; detail.textContent = lang() === 'en' ? person.detailEn : person.detail;
      const links = document.createElement('div'); links.className = 'exhibit-links';
      const imageLink = document.createElement('a'); imageLink.className = 'image-source'; imageLink.href = `https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(person.name)}`; imageLink.target = '_blank'; imageLink.rel = 'noopener noreferrer'; imageLink.textContent = text('Acervo de imagens ↗', 'Image collection ↗');
      const bibliographyLink = document.createElement('a'); bibliographyLink.className = 'image-source'; bibliographyLink.href = `bibliografia.html#${person.id}`; bibliographyLink.textContent = text('Bibliografia ↗', 'Bibliography ↗');
      links.append(imageLink, bibliographyLink);
      article.append(img, title, summary, detail, links); container.appendChild(article);
    });
  }
  render();
  window.addEventListener('musedelas:languagechange', render);
})();
