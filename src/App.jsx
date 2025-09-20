import React, { useState, useEffect } from 'react';
import Container from './components/Container';
import Card from './components/Card';
import { fetchPopularMovies, fetchGenres } from './API/api';

const App = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [moviesData, genresData] = await Promise.all([
          fetchPopularMovies(),
          fetchGenres()
        ]);
        
        setMovies(moviesData);
        setGenres(genresData);
        setError(null);
      } catch (err) {
        setError('Error al cargar los datovichs, fijate la key papi');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mb-4 mx-auto"></div>
          <p className="text-white text-xl">Cargando películas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-900 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md mx-4">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            Verifica tu API key en el archivo .env
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black bg-opacity-20 backdrop-blur-sm border-b border-white border-opacity-20">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-white text-center mb-2">
            Movies UTN | JVargas
          </h1>
          <p className="text-center text-blue-200">
            Estas son las películas más populares del momento
          </p>
        </div>
      </header>

      {/* Movies Grid */}
      <Container>
        {movies.map(movie => (
          <Card 
            key={movie.id} 
            movie={movie} 
            genres={genres}
          />
        ))}
      </Container>

      {/* Footer */}
      <footer className="bg-black bg-opacity-20 backdrop-blur-sm border-t border-white border-opacity-20 mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-white opacity-75">
            Proyecto UTN | JVargas
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;