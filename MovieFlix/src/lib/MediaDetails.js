import Media from './Media.js';

export default class MediaDetails extends Media {
  rating;
  genres;
  backgroundImage;
  overview;

  constructor(
    rating,
    genres,
    overview,
    id,
    title,
    releaseDate,
    backgroundImage,
    posterImage
  ) {
    super(id, title, releaseDate, posterImage);
    
    this.rating = rating;
    this.genres = genres || [];  // Säkerställer att genres alltid är en array
    this.backgroundImage = backgroundImage;
    this.overview = overview;
  }

  // Getter för att formatera genrer som en kommaseparerad lista
  get formattedGenres() {
    return this.genres.length > 0 ? this.genres.map(genre => genre.name).join(', ') : 'Ingen genre tillgänglig';
  }

  // Getter för att validera och formatera ratingen
  get formattedRating() {
    return this.rating && this.rating >= 0 && this.rating <= 10 ? this.rating.toFixed(1) : 'N/A';
  }

  // Getter för att hantera bakgrundsbilden
  get backgroundImageUrl() {
    return this.backgroundImage
      ? `https://image.tmdb.org/t/p/original/${this.backgroundImage}`
      : '../../assets/images/No-Image.jpg';
  }
}
