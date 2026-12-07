(() => {
  const data = window.MUSEDELAS_DATA || [];
  const roomsContainer = document.getElementById('rooms');
  const lobby = document.getElementById('lobby');
  const hero = document.querySelector('.hero');
  const roomView = document.getElementById('room-view');
  const roomLabel = document.getElementById('room-label');
  const roomTitle = document.getElementById('room-title');
  const roomDescription = document.getElementById('room-description');
  const exhibitsContainer = document.getElementById('exhibits');
  const fullPageLink = document.getElementById('full-page-link');
  let activeRoom = null;

  const lang = () => window.MuseDelas?.getLanguage() || 'pt';
  const text = (pt, en) => window.MuseDelas?.text(pt, en) || pt;

  function renderRooms() {
    roomsContainer.replaceChildren();
    data.forEach((room, index) => {
      const card = document.createElement('button');
      card.className = 'room-card'; card.type = 'button';
      const img = document.createElement('img');
      window.MuseDelas.configureImage(img, room.people[0]);
      const info = document.createElement('div');
      const label = document.createElement('small'); label.textContent = text(`Sala ${String(index + 1).padStart(2,'0')}`, `Gallery ${String(index + 1).padStart(2,'0')}`);
      const title = document.createElement('h3'); title.textContent = lang() === 'en' ? room.nameEn : room.name;
      const description = document.createElement('p'); description.textContent = lang() === 'en' ? room.descEn : room.desc;
      const action = document.createElement('span'); action.className = 'card-action'; action.textContent = text('Entrar na sala →', 'Enter gallery →');
      info.append(label, title, description, action); card.append(img, info);
      card.addEventListener('click', () => openRoom(index));
      roomsContainer.appendChild(card);
    });
  }

  function addExhibit(person) {
    const article = document.createElement('article'); article.className = 'exhibit';
    const img = document.createElement('img'); window.MuseDelas.configureImage(img, person);
    const title = document.createElement('h3'); title.textContent = person.name;
    const description = document.createElement('p'); description.textContent = lang() === 'en' ? person.descEn : person.desc;
    const links = document.createElement('div'); links.className = 'exhibit-links';
    const imageLink = document.createElement('a'); imageLink.className = 'image-source'; imageLink.href = `https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(person.name)}`; imageLink.target = '_blank'; imageLink.rel = 'noopener noreferrer'; imageLink.textContent = text('Acervo de imagens ↗', 'Image collection ↗');
    const bibliographyLink = document.createElement('a'); bibliographyLink.className = 'image-source'; bibliographyLink.href = `bibliografia.html#${person.id}`; bibliographyLink.textContent = text('Bibliografia ↗', 'Bibliography ↗');
    links.append(imageLink, bibliographyLink); article.append(img, title, description, links); exhibitsContainer.appendChild(article);
  }

  function openRoom(index) {
    activeRoom = index;
    const room = data[index];
    roomLabel.textContent = text(`Sala ${String(index + 1).padStart(2,'0')}`, `Gallery ${String(index + 1).padStart(2,'0')}`);
    roomTitle.textContent = lang() === 'en' ? room.nameEn : room.name;
    roomDescription.textContent = lang() === 'en' ? room.descEn : room.desc;
    fullPageLink.href = `${room.id}.html`;
    exhibitsContainer.replaceChildren(); room.people.forEach(addExhibit);
    hero.hidden = true; lobby.classList.add('hidden'); roomView.classList.add('active');
    roomTitle.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeRoom() {
    activeRoom = null; hero.hidden = false; roomView.classList.remove('active'); lobby.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('back-button').addEventListener('click', closeRoom);
  window.addEventListener('musedelas:languagechange', () => { renderRooms(); if (activeRoom !== null) openRoom(activeRoom); });
  renderRooms();
})();
