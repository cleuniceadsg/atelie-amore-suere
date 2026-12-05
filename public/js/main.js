document.addEventListener('DOMContentLoaded', async () => {
  let todosProdutos = await ApiService.buscarProdutos();

  const atualizarVitrine = () => {
    const filtrados = Filtros.aplicar(todosProdutos);
    RenderCatalogo.renderizar(filtrados);
  };

  // Eventos dos 5 botões de família
  document.querySelectorAll('.btn-familia').forEach((botao) => {
    botao.addEventListener('click', () => {
      document.querySelectorAll('.btn-familia').forEach((b) => b.classList.remove('ativo'));
      botao.classList.add('ativo');
      Filtros.familiaAtual = botao.getAttribute('data-familia');
      atualizarVitrine();
    });
  });

  // Eventos do campo de pesquisa
  const inputPesquisa = document.getElementById('input-pesquisa');
  const btnLimpar = document.getElementById('btn-limpar-busca');

  inputPesquisa.addEventListener('input', (e) => {
    Filtros.termoBusca = e.target.value;
    btnLimpar.hidden = !Filtros.termoBusca;
    atualizarVitrine();
  });

  btnLimpar.addEventListener('click', () => {
    inputPesquisa.value = '';
    Filtros.termoBusca = '';
    btnLimpar.hidden = true;
    atualizarVitrine();
  });

  RenderModal.iniciarEventos();
  Contato.iniciar();
  atualizarVitrine();
});