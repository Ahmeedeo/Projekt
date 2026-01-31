import * as http from '../../lib/helpers/httpClient.js';
import Media from '../../lib/Media.js';
import * as dom from '../../lib/dom.js';

const movieList = document.querySelector('#top-movies');
const searchForm = document.querySelector('#searchForm');
const pageNumber = document.querySelector('#pageNo');
const numberOfPages = document.querySelector('#pages');
const pagination = document.querySelectorAll('.pagination-btn');

let searchValue = undefined;

const initApp = () => {
  pagination.forEach((page) => page.addEventListener('click', moveToPage));
  searchForm.addEventListener('submit', handleSearch);
  loadMovies();
};

const loadMovies = async (page = 1) => {
  let data;

  if (!searchValue) {
    data = await http.get('discover/movie', page);
  } else {
    data = await http.search('movie', searchValue, page);
  }

  const movies = data.results.map(
    (movie) =>
      new Media(movie.id, movie.title, movie.release_date, movie.poster_path)
  );

  displayPagination(data);
  renderMovies(movies);
};

const renderMovies = (movies) => {
  clear();
  movies.forEach((movie) => {
    movieList.appendChild(dom.createDisplayMediaCard(movie, 'movie'));
  });
};

const displayPagination = (data) => {
  const pages = data.total_pages > 500 ? 500 : data.total_pages;
  pageNumber.textContent = data.page;
  numberOfPages.textContent = pages;
};

const clear = () => {
  movieList.innerHTML = '';
};

const handleSearch = (e) => {
  e.preventDefault();
  const input = document.querySelector('#searchInput').value.trim();

  searchValue = input === '' ? undefined : input;
  loadMovies();
};

const moveToPage = (e) => {
  const id = e.currentTarget.id;
  let currentPage = +pageNumber.textContent;
  const totalPages = +numberOfPages.textContent;

  switch (id) {
    case 'gotoFirst':
      loadMovies(1);
      break;
    case 'gotoPrevious':
      if (currentPage > 1) loadMovies(currentPage - 1);
      break;
    case 'gotoNext':
      if (currentPage < totalPages) loadMovies(currentPage + 1);
      break;
    case 'gotoLast':
      loadMovies(totalPages);
      break;
  }
};

document.addEventListener('DOMContentLoaded', initApp);
