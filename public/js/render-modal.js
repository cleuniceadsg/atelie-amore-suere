const RenderModal = {
  abrir(produto) {
    const modal = document.getElementById('modal-produto');
    document.getElementById('modal-img').src = produto.imagem;
    document.getElementById('modal-img').alt = produto.nome;
    document.getElementById('modal-familia').textContent = produto.familia;
    document.getElementById('modal-titulo').textContent = produto.nome;
    document.getElementById('modal-codigo').textContent = `Código: ${produto.id}`;
    document.getElementById('modal-descricao').textContent = produto.descricao;
    document.getElementById('modal-tecido').textContent = produto.tecido;
    document.getElementById('modal-tamanhos').textContent = produto.tamanhos;
    document.getElementById('modal-preco').textContent = produto.preco;

    const msg = `Olá! Gostei da peça *${produto.nome}* (Cód: ${produto.id}) no site do ${CONFIG.nomeAtelie}. Gostaria de fazer um orçamento.`;
    document.getElementById('modal-btn-whatsapp').href = Utils.gerarLinkWhatsapp(msg);

    modal.hidden = false;
  },

  fechar() {
    document.getElementById('modal-produto').hidden = true;
  },

  iniciarEventos() {
    const modal = document.getElementById('modal-produto');
    document.getElementById('btn-fechar-modal').addEventListener('click', () => this.fechar());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.fechar();
    });
  }
};