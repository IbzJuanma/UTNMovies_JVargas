import React from 'react';
import { IMAGE_BASE_URL } from '../API/api';

const Card = ({ movie, genres }) => {
  const getGenreNames = (genreIds) => {
    return genreIds
      .map(id => genres.find(genre => genre.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:scale-105">
      <div className="relative">
        <img
          src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'}
          alt={movie.title}
          className="w-full h-96 object-cover"
        />
        <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-1 rounded-full text-sm font-bold">
          ⭐ {movie.vote_average.toFixed(1)}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {movie.title}
        </h3>
        <p className="text-gray-600 text-sm mb-2">
          <span className="font-semibold">Fechovich:</span> {new Date(movie.release_date).toLocaleDateString('es-ES')}
        </p>
        <p className="text-gray-600 text-sm mb-3">
          <span className="font-semibold">Generos:</span> {getGenreNames(movie.genre_ids)}
        </p>
        <p className="text-gray-700 text-sm line-clamp-3">
          {movie.overview}
        </p>
      </div>
    </div>
  );
};

export default Card;