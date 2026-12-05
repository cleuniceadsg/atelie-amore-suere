const ApiService = {
  // Fallback caso o site seja aberto sem o servidor Node/Express
  produtosFallback: [
    {
      id: 'CAM-01',
      nome: 'Camiseta Básica Algodão Pima',
      familia: 'Camisetas',
      descricao: 'Modelagem confortável com acabamento reforçado na gola.',
      tecido: '100% Algodão Pima',
      tamanhos: 'P, M, G, GG',
      preco: 'Sob consulta',
      imagem: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
    }
  ],

  /* Bloco original para servidor Node.js (mantido comentado)
  async buscarProdutos() {
    try {
      const resposta = await fetch(`${CONFIG.apiBaseUrl}/produtos`);
      if (!resposta.ok) throw new Error('Falha na API');
      return await resposta.json();
    } catch (erro) {
      console.warn('Usando catálogo local de contingência:', erro.message);
      return this.produtosFallback;
    }
  },
  */

  // Novo bloco para leitura direta no GitHub Pages
  async buscarProdutos() {
    try {
      const resposta = await fetch('produtos.json');
      if (!resposta.ok) throw new Error('Falha ao carregar produtos.json');
      return await resposta.json();
    } catch (erro) {
      console.warn('Usando catálogo local de contingência:', erro.message);
      return this.produtosFallback;
    }
  },

  async enviarContatoSite(dados) {
    const resposta = await fetch(`${CONFIG.apiBaseUrl}/contato`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
    return await resposta.json();
  }
};