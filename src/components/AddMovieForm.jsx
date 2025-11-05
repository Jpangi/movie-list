import { useState } from "react";

const AddMovieForm = ({onAdd}) =>{
    const [title, setTitle] = useState(' ')
    const [year, setYear] = useState(' ')
    const [genre, setGenre] = useState(' ')

    const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onAdd({ title, year: year || '????', genre: genre || 'Unknown' })
      setTitle('')
      setYear('')
      setGenre('')
    }
  }

    return (
      <form
        onSubmit={handleSubmit}
        style={{ textAlign: "center", margin: "2rem" }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie title"
          style={{ padding: "0.5rem", width: "200px" }}
        />
        <input
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Year"
          style={{ padding: "0.5rem", width: "200px" }}
        />
        <input
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          placeholder="Genre"
          style={{ padding: "0.5rem", width: "200px" }}
        />
        <button
          type="submit"
          style={{ padding: "0.5rem 1rem", marginLeft: "0.5rem" }}
        >
          Add
        </button>
      </form>
    );
}
export default AddMovieForm
