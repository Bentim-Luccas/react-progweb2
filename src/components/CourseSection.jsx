// Seção que transforma os dados de uma categoria em uma grade de cartões.

import CourseCard from "./CourseCard";

// Recebe uma categoria e repassa aos cartões as ações e os dados de favoritos vindos de App.
function CourseSection({
  category,
  onSelect,
  onFavorite,
  favorites
}) {
  // O ID da seção é o mesmo usado como destino no link do cabeçalho.
  return (
    <section id={category.id} className="course-section">
      <h2>{category.title}</h2>

      <div className="course-grid">
        {/* O map cria um cartão por aula, e includes verifica se seu ID está nos favoritos. */}
        {category.courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onSelect={onSelect}
            onFavorite={onFavorite}
            isFavorite={favorites.includes(course.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default CourseSection;
