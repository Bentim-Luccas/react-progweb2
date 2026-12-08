// Componente principal do catálogo. Coordena a busca, os favoritos e a abertura do vídeo.

import { useState } from "react";
import Header from "./components/Header";
import CourseSection from "./components/CourseSection";
import CourseCard from "./components/CourseCard";
import VideoPlayer from "./components/VideoPlayer";
import { categories } from "./data/courses";
import "./App.css";

// Os valores de estado ficam neste componente e são passados aos filhos por props.
function App() {
  // Cada useState devolve o valor atual e a função que agenda sua atualização.
  const [selectedCourse, setSelectedCourse] = useState(null);
  // O campo de busca guarda o texto digitado, e os favoritos guardam os IDs em memória.
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  // A atualização usa o estado anterior para alternar o favorito, mesmo com atualizações enfileiradas.
  function handleFavorite(id) {
    // O ternário remove o ID existente com filter ou cria outra lista com spread e adiciona o ID.
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  // O map percorre as categorias. O spread copia cada categoria, e filter mantém apenas os títulos que contêm a busca.
  const filteredCategories = categories.map((category) => ({
    ...category,
    courses: category.courses.filter((course) =>
      // A conversão para minúsculas faz a busca ignorar diferenças entre maiúsculas e minúsculas.
      course.title.toLowerCase().includes(search.toLowerCase())
    ),
  }));

  // O flatMap reúne as aulas de todas as categorias. O filter seleciona os favoritos sem depender do termo da busca.
  const favoriteCourses = categories
    .flatMap((category) => category.courses)
    .filter((course) => favorites.includes(course.id));

  // O fragmento JSX agrupa o cabeçalho, o conteúdo e o modal sem criar um elemento HTML extra.
  return (
    <>
      <Header categories={categories} />

      <main id="home">
        <section className="hero">
          <h1>Bem-vindo ao DevFlix</h1>
          <p>Aprenda programação com aulas gratuitas.</p>

          {/* O campo é controlado pelo estado search. onChange copia o valor digitado e a busca é recalculada. */}
          <input
            type="text"
            placeholder="Pesquisar aulas..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </section>

        {/* Cada categoria gera uma seção. A prop key distingue os itens, e as funções de callback atualizam o estado aqui. */}
        {filteredCategories.map((category) => (
          <CourseSection
            key={category.id}
            category={category}
            onSelect={setSelectedCourse}
            onFavorite={handleFavorite}
            favorites={favorites}
          />
        ))}

        <section id="favoritos" className="course-section">
          <h2>Meus Favoritos</h2>

          {/* O ternário escolhe entre a mensagem de lista vazia e a grade de favoritos. */}
          {favoriteCourses.length === 0 ? (
            <p>Nenhuma aula favorita.</p>
          ) : (
            <div className="course-grid">
              {favoriteCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onSelect={setSelectedCourse}
                  onFavorite={handleFavorite}
                  isFavorite={favorites.includes(course.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* O modal recebe o curso selecionado. Ao fechar, o estado volta a null. */}
      <VideoPlayer
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </>
  );
}

export default App;
