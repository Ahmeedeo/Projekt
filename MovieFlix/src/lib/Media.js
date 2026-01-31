export default class Media {
  constructor(id, title, releaseDate, posterImage) {
    this.id = id;
    this.title = title;
    this.releaseDate = releaseDate;
    this.posterImage = posterImage;
  }

  // Getter för att formatera datumet bättre
  get formattedReleaseDate() {
    const date = new Date(this.releaseDate);
    return `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
  }

  // Setter för att uppdatera posterbilden
  set updatePosterImage(newImage) {
    this.posterImage = newImage;
  }

  // Getter för posterbilden, med fallback
  get poster() {
    return this.posterImage || '../../assets/images/No-Image.jpg';
  }
}
