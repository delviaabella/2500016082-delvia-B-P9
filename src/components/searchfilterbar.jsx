function SearchFilterBar({
  searchTerm,
  onSearchChange,
  genres = [],
  selectedGenre = 'Semua',
  onGenreChange,
}) {
  return (
    <div
      style={{
        backgroundColor: '#151c2c',
        border: '1px solid #243049',
        padding: '1.25rem',
        borderRadius: '14px',
        marginBottom: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <input
        type="text"
        placeholder="🔍 Cari judul film (contoh: Agak Laen, Interstellar, Dune)..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 16px',
          backgroundColor: '#0b0f19',
          border: '1px solid #334155',
          borderRadius: '10px',
          color: '#f8fafc',
          fontSize: '0.95rem',
          outline: 'none',
        }}
      />

      {genres.length > 0 && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => onGenreChange(genre)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '20px',
                  border: active ? '1px solid #f59e0b' : '1px solid #334155',
                  backgroundColor: active ? '#f59e0b' : '#0b0f19',
                  color: active ? '#0b0f19' : '#cbd5e1',
                  fontWeight: active ? '700' : '500',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {genre}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SearchFilterBar;