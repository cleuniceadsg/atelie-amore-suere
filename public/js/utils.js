const Utils = {
  normalizarTexto(texto) {
    return (texto || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  },

  gerarLinkWhatsapp(mensagem) {
    const textoCodificado = encodeURIComponent(mensagem);
    return `https://wa.me/${CONFIG.whatsappNumero}?text=${textoCodificado}`;
  }
};