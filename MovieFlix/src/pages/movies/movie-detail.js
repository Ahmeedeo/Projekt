// movie-detail.js
import * as http from '../../lib/helpers/httpClient.js';
import MediaDetails from '../../lib/MediaDetails.js';
import * as dom from '../../lib/dom.js';

const initApp = () => {
  loadMovie();
};

const loadMovie = async () => {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');

    if (!id) {
      throw new Error("Filmid saknas i URL:en.");
    }

    const data = await http.get(`movie/${id}`);

    if (!data || !data.id || !data.title) {
      throw new Error("Ogiltigt eller ofullständigt filmsvar från API:t.");
    }

    const mediaDetails = new MediaDetails(
      data.vote_average,
      data.genres,
      data.overview,
      data.id,
      data.title,
      data.release_date,
      data.backdrop_path,
      data.poster_path
    );

    const detailsContainer = document.querySelector('#details');
    if (!detailsContainer) {
      throw new Error("Elementet med id 'details' finns inte i HTML-filen.");
    }

    detailsContainer.appendChild(dom.createDetailsPage(mediaDetails));
    detailsContainer.appendChild(dom.createBackgroundOverlay(mediaDetails));
  } catch (error) {
    console.error("Kunde inte ladda filmen:", error.message || error);
  }
};

document.addEventListener('DOMContentLoaded', initApp);
