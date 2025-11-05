import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import MovieList from './components/MovieList'
import AddMovieForm from './components/AddMovieForm'

function App() {
  const [movies, setMovies] = useState(
    [
    { title: "Aliens", year: 1986, genre: "Sci-Fi" },
    { title: "Predator: Badlands", year: 2025, genre: "Sci-Fi" },
    { title: "The Matrix", year: 1999, genre: "Sci-Fi" },
    { title: "Along Came Polly", year: 2004, genre: "Comedy" },
  ]
  )

const handleAddMovie = (newMovie) =>{
  setMovies([...movies, newMovie])
}

  return (
    <>
    <Header/>
    <main>
      <AddMovieForm onAdd={handleAddMovie}/>
      <MovieList movies={movies}/>
    </main>
    </>
  )
}

export default App
