import * as http from '../../lib/helpers/httpClient.js';
import Media from '../../lib/Media.js';
import * as dom from '../../lib/dom.js';

const showList = document.querySelector('#top-shows');
const searchForm = document.querySelector('#searchForm');
const pageNumber = document.querySelector('#pageNo');
const numberOfPages = document.querySelector('#pages');
const pagination = document.querySelectorAll('.pagination-btn');

// Global variable to hold search value
let searchValue = undefined;

const initApp = () => {
  pagination.forEach((page) => page.addEventListener('click', moveToPage));
  loadShows(); // Initial load on page load
};

// Function to load shows based on the current page
const loadShows = async (page = 1) => {
  let data = undefined;

  try {
    // Fetch popular shows or search results based on the search query
    if (!searchValue) {
      data = await http.get('tv/popular', page);
    } else {
      data = await http.search('tv', searchValue, page);
    }

    // Map response data to Media instances
    const shows = data.results.map(
      (show) =>
        new Media(show.id, show.name, show.first_air_date, show.poster_path)
    );

    // Display pagination
    displayPagination(data);
    clear(); // Clear previous results

    // Render the shows on the page
    shows.forEach((show) => {
      showList.appendChild(dom.createDisplayMediaCard(show, 'tv'));
    });
  } catch (error) {
    console.error('Error loading shows:', error);
    alert('Failed to load shows. Please try again later.');
  }
};

// Function to update pagination display
const displayPagination = (data) => {
  const pages = Math.min(data.total_pages, 500); // Limit total pages to 500
  pageNumber.innerHTML = data.page;
  numberOfPages.innerHTML = pages;
};

// Function to clear the show list container
const clear = () => {
  showList.innerHTML = '';
};

// Handle search form submission
const handleSearch = async (e) => {
  e.preventDefault();

  searchValue = document.querySelector('#searchInput').value;

  if (searchValue.trim() === '') {
    searchValue = undefined;
  }

  loadShows(); // Reload shows based on the search query
};

// Handle pagination clicks
const moveToPage = (e) => {
  const id = e.target.parentElement.id;
  let page = parseInt(pageNumber.innerHTML);

  switch (id) {
    case 'gotoFirst':
      loadShows(1); // Go to the first page
      break;
    case 'gotoNext':
      if (page < parseInt(numberOfPages.innerHTML)) {
        page++;
        loadShows(page);
      }
      break;
    case 'gotoPrevious':
      if (page > 1) {
        page--;
        loadShows(page);
      }
      break;
    case 'gotoLast':
      loadShows(parseInt(numberOfPages.innerHTML)); // Go to the last page
      break;
  }
};

// Event listeners
document.addEventListener('DOMContentLoaded', initApp);
searchForm.addEventListener('submit', handleSearch);
