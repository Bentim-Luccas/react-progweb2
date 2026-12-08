// Cartão que apresenta os dados de uma aula e oferece ações de reprodução e favorito.

// As props trazem os dados da aula, os callbacks dos botões e seu estado de favorito.
function CourseCard({ course, onSelect, onFavorite, isFavorite }) {
  return (
    <div className="course-card">
      {/* A URL da miniatura do YouTube é montada com o ID do vídeo. O título serve como texto alternativo. */}
      <img
        src={`https://img.youtube.com/vi/${course.videoId}/hqdefault.jpg`}
        alt={course.title}
      />

      <div className="course-info">
        <h3>{course.title}</h3>
        <p>{course.description}</p>

        {/* As funções de onClick são chamadas no clique. Assistir envia a aula inteira, e favoritar envia o ID. */}
        <div className="card-buttons">
          <button onClick={() => onSelect(course)}>
            Assistir
          </button>

          <button onClick={() => onFavorite(course.id)}>
            {isFavorite ? "♥ Favoritado" : "♡ Favoritar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
