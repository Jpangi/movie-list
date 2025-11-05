import MovieCard from "./MovieCard";

const MovieList = ({movies})=>{

  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {movies.map((movie, index) => (
        <MovieCard
          key={index}
          title={movie.title}
          year={movie.year}
          genre={movie.genre}
        />
      ))}
    </section>
  )
}

export default MovieList