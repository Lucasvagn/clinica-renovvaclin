// Aguarda o carregamento completo do DOM antes de registrar os eventos
document.addEventListener('DOMContentLoaded', () => {
  const botaoMenu = document.getElementById('botao-menu');
  const navegacaoPrincipal = document.getElementById('navegacao-principal');

  // Garante que ambos os elementos existem antes de anexar os eventos
  if (botaoMenu && navegacaoPrincipal) {
    botaoMenu.addEventListener('click', () => {
      // Alterna a classe "aberto" para exibir ou ocultar o menu no mobile
      const menuAberto = navegacaoPrincipal.classList.toggle('aberto');
      botaoMenu.setAttribute('aria-expanded', String(menuAberto));
      botaoMenu.textContent = menuAberto ? '✕' : '☰';
    });

    // Fecha o menu automaticamente ao clicar em qualquer link de navegação
    const linksNavegacao = navegacaoPrincipal.querySelectorAll('a');
    linksNavegacao.forEach((link) => {
      link.addEventListener('click', () => {
        navegacaoPrincipal.classList.remove('aberto');
        botaoMenu.setAttribute('aria-expanded', 'false');
        botaoMenu.textContent = '☰';
      });
    });
  }
});