import React, { useState } from 'react';
import './MovieList.css';

function MovieList() {
  const [movies] = useState([
    { title: 'Inception', genre: 'Sci-Fi', releaseYear: 2010 },
    { title: 'Titanic', genre: 'Romance', releaseYear: 1997 },
    { title: 'The Dark Knight', genre: 'Action', releaseYear: 2008 },
    { title: 'Interstellar', genre: 'Sci-Fi', releaseYear: 2014 },
    { title: 'La La Land', genre: 'Musical', releaseYear: 2016 },
    { title: 'The Notebook', genre: 'Romance', releaseYear: 2004 },
    { title: 'Avengers: Endgame', genre: 'Action', releaseYear: 2019 },
    { title: 'Coco', genre: 'Animation', releaseYear: 2017 }
  ]);

  const [selectedGenre, setSelectedGenre] = useState('All Genres');

  const genres = ['All Genres', ...new Set(movies.map((movie) => movie.genre))];

  const filteredMovies =
    selectedGenre === 'All Genres'
      ? movies
      : movies.filter((movie) => movie.genre === selectedGenre);

  const handleGenreChange = (event) => {
    setSelectedGenre(event.target.value);
  };

  const handleMovieClick = (title) => {
    alert(title);
  };

  return (
    <div className="movie-list-container">
      <h1>Movie List</h1>

      <div className="filter-section">
        <label htmlFor="genre">Filter by Genre: </label>
        <select id="genre" value={selectedGenre} onChange={handleGenreChange}>
          {genres.map((genre, index) => (
            <option key={index} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="movie-grid">
        {filteredMovies.map((movie, index) => (
          <div
            key={index}
            className="movie-card"
            onClick={() => handleMovieClick(movie.title)}
          >
            <h2>{movie.title}</h2>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Release Year:</strong> {movie.releaseYear}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;