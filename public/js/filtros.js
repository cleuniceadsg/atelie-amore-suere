const Filtros = {
  familiaAtual: 'Todos',
  termoBusca: '',

  aplicar(produtos) {
    const termoNorm = Utils.normalizarTexto(this.termoBusca);

    return produtos.filter((item) => {
      const bateFamilia =
        this.familiaAtual === 'Todos' || item.familia === this.familiaAtual;

      const textoItem = Utils.normalizarTexto(
        `${item.nome} ${item.descricao} ${item.tecido} ${item.id} ${item.familia}`
      );
      const bateBusca = !termoNorm || textoItem.includes(termoNorm);

      return bateFamilia && bateBusca;
    });
  }
};