// Modal que exibe o vídeo do YouTube correspondente à aula selecionada.

// Recebe a aula pela prop course e usa onClose para pedir o fechamento ao componente pai.
function VideoPlayer({ course, onClose }) {
  // Retornar null mantém o modal e o iframe fora da tela enquanto nenhuma aula estiver selecionada.
  if (!course) return null;

  // Clicar no fundo fecha o modal. stopPropagation impede que cliques dentro do conteúdo acionem o fundo.
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-label={course.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <h2>{course.title}</h2>

        <div className="video-container">
          {/* O iframe incorpora o player do YouTube usando o videoId da aula. */}
          <iframe
            src={`https://www.youtube.com/embed/${course.videoId}`}
            title={course.title}
            allowFullScreen
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          />
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
