const Contato = {
  iniciar() {
    const linkDireto = Utils.gerarLinkWhatsapp(CONFIG.mensagemPadraoWhatsapp);
    document.getElementById('link-whatsapp-direto').href = linkDireto;
    document.getElementById('fab-whatsapp').href = linkDireto;

    const form = document.getElementById('form-contato');
    const btnSite = document.getElementById('btn-enviar-site');
    const status = document.getElementById('status-contato');

    // Envio direto abrindo o WhatsApp com os dados preenchidos
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('contato-nome').value.trim();
      const familia = document.getElementById('contato-familia').value;
      const mensagem = document.getElementById('contato-mensagem').value.trim();

      const textoWhats = `Olá, me chamo *${nome}*!\nInteresse: *${familia}*\nDetalhes: ${mensagem}`;
      window.open(Utils.gerarLinkWhatsapp(textoWhats), '_blank');
    });

    // Registro opcional no backend Node/Express
    btnSite.addEventListener('click', async () => {
      const payload = {
        nome: document.getElementById('contato-nome').value.trim(),
        telefone: document.getElementById('contato-telefone').value.trim(),
        familia: document.getElementById('contato-familia').value,
        mensagem: document.getElementById('contato-mensagem').value.trim()
      };

      if (!payload.nome || !payload.mensagem) {
        status.textContent = 'Preencha seu nome e os detalhes do pedido.';
        return;
      }

      try {
        const res = await ApiService.enviarContatoSite(payload);
        status.textContent = res.mensagem || 'Mensagem enviada!';
        form.reset();
      } catch {
        status.textContent = 'Use o botão verde para enviar diretamente pelo WhatsApp.';
      }
    });
  }
};