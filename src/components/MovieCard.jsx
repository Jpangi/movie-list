// src/components/MovieCard.jsx
const MovieCard = ({title, year, genre}) => {
  return (
    <div style={{
      border: '2px solid #333',
      borderRadius: '12px',
      padding: '1rem',
      margin: '1rem',
      width: '220px',
      textAlign: 'center',
      background: '#f9f9f9',
      color: "black"
    }}>
      <h3><strong>{title}</strong></h3>
      <p>{year} • {genre}</p>
      <button>Remove</button>
    </div>
  )
}

export default MovieCard

