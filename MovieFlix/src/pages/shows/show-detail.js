import * as http from '../../lib/helpers/httpClient.js';
import MediaDetails from '../../lib/MediaDetails.js';
import * as dom from '../../lib/dom.js';

const initApp = () => {
  loadShow();
};

const loadShow = async () => {
  const id = getIdFromUrl();
  
  if (!id) {
    console.error('Show ID not found in URL.');
    return;
  }

  try {
    const data = await http.get(`tv/${id}`);

    if (data) {
      const mediaDetails = new MediaDetails(
        data.vote_average,
        data.genres,
        data.overview,
        data.id,
        data.name,
        data.first_air_date,
        data.backdrop_path,
        data.poster_path
      );

      const detailsContainer = document.querySelector('#details');
      
      // Skapa ett dokumentfragment för att minska ommålning och omberäkning av layouten
      const fragment = document.createDocumentFragment();
      fragment.appendChild(dom.createDetailsPage(mediaDetails));
      fragment.appendChild(dom.createBackgroundOverlay(mediaDetails));
      
      // Lägg till fragmentet till DOM:en
      detailsContainer.appendChild(fragment);
    }
  } catch (error) {
    console.error('Error loading show details:', error);
  }
};

// Funktion för att extrahera id från URL:en
const getIdFromUrl = () => {
  const params = new URLSearchParams(location.search);
  return params.get('id');
};

document.addEventListener('DOMContentLoaded', initApp);
