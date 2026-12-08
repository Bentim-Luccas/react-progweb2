// Cabeçalho com os atalhos do catálogo para o início, as categorias e os favoritos.

// A prop categories é a lista usada para montar os itens de navegação.
function Header({ categories }) {
  return (
    <header className="header">
      <a href="#home" className="logo">
        DEVFLIX
      </a>

      <nav>
        <a href="#home">Início</a>

        {/* Cada link usa o ID da seção como âncora. O navegador rola até ela na mesma página. */}
        {categories.map((category) => (
          <a key={category.id} href={`#${category.id}`}>
            {category.title}
          </a>
        ))}

        <a href="#favoritos">Favoritos</a>
      </nav>
    </header>
  );
}

export default Header;
