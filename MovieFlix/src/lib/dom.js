// Funktion för att skapa en mediekort
export const createDisplayMediaCard = (media, mediaType) => {
  const display = document.createElement('div');
  
  const detailsPage = mediaType === 'movie' ? 'movie-details' : 'show-details';
  
  // Skapa bildens HTML
  const posterImage = media.posterImage
    ? `<img src="https://image.tmdb.org/t/p/w500${media.posterImage}" alt="${media.title}"/>`
    : `<img src="../../assets/images/No-Image.jpg" alt="${media.title}"/>`;

  // Skapa HTML-strukturen för kortet
  const html = `
    <section class="card">
      <a href="./${detailsPage}.html?id=${media.id}">
        ${posterImage}
      </a>
      <div class="card-body">
        <h5 class="card-title">${media.title}</h5>
        <p class="card-text">
          <small class="text-muted">Premiär datum: ${media.releaseDate}</small>
        </p>
      </div>
    </section>
  `;
  
  display.innerHTML = html;
  return display;
};

// Funktion för att skapa en detaljerad sida för media
export const createDetailsPage = (media) => {
  const detailsInfo = document.createElement('div');

  // Skapa bildens HTML
  const posterImage = media.posterImage
    ? `<img src="https://image.tmdb.org/t/p/w500${media.posterImage}" alt="${media.title}"/>`
    : `<img src="../assets/images/No-Image.jpg" alt="${media.title}"/>`;

  // Skapa HTML-strukturen för detaljsidan
  detailsInfo.innerHTML = `
    <div class="details-top">
      <div>
        ${posterImage}
      </div>
      <div class="info">
        <h2>${media.title}</h2>
        <p>
          <i class="fas fa-star rating"></i>
          ${media.rating.toFixed(1)} / 10
        </p>
        <p class="text-muted">
          Premiär: ${media.releaseDate}
        </p>
        <p>${media.overview}</p>
        <h5>Genre</h5>
        <ul>
          ${media.genres.map((genre) => `<li>${genre.name}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  
  return detailsInfo;
};

// Funktion för att skapa bakgrundsöverlägg
export const createBackgroundOverlay = (media) => {
  const overlayDiv = document.createElement('div');

  // Sätt bakgrundsbild om den finns
  overlayDiv.style.backgroundImage = media.backgroundImage
    ? `url(https://image.tmdb.org/t/p/original/${media.backgroundImage})`
    : 'none';

  // Stilinställningar för bakgrundsöverlägg
  Object.assign(overlayDiv.style, {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    width: '100vw',
    height: '100vh',
    position: 'absolute',
    top: '0',
    left: '0',
    zIndex: '-1',
    opacity: '0.3',
  });

  return overlayDiv;
};
