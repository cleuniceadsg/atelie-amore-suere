const RenderCatalogo = {
  renderizar(produtosFiltrados) {
    const grid = document.getElementById('grid-produtos');
    const titulo = document.getElementById('titulo-categoria');
    const contador = document.getElementById('contador-resultados');

    titulo.textContent =
      Filtros.familiaAtual === 'Todos' ? 'Todas as Peças' : Filtros.familiaAtual;
    contador.textContent = `${produtosFiltrados.length} ${
      produtosFiltrados.length === 1 ? 'item' : 'itens'
    }`;

    if (produtosFiltrados.length === 0) {
      grid.innerHTML =
        '<p>Nenhuma peça encontrada com esse filtro. Tente outro termo ou fale conosco no WhatsApp!</p>';
      return;
    }

    grid.innerHTML = produtosFiltrados
      .map(
        (produto) => `
        <article class="card-produto" data-id="${produto.id}">
          <div class="card-img-wrapper">
            <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" />
          </div>
          <div class="card-info">
            <span class="badge-familia">${produto.familia}</span>
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <button type="button" class="btn-ver-peca">Ver Detalhes</button>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('.card-produto').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        const selecionado = produtosFiltrados.find((p) => p.id === id);
        if (selecionado) RenderModal.abrir(selecionado);
      });
    });
  }
};