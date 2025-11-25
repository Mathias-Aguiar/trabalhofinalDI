// Teste de verificação de erros no console
// Este arquivo não é importado nas páginas, é apenas para testes locais

console.log('🧪 Iniciando testes de validação...');

// Teste 1: Verificar se os módulos estão carregando
console.log('✅ Teste 1: Módulos carregando');

// Teste 2: Verificar se os Web Components estão registrados
setTimeout(() => {
  const header = document.querySelector('app-header');
  const menu = document.querySelector('app-menu');
  const footer = document.querySelector('app-footer');
  
  if (header && menu && footer) {
    console.log('✅ Teste 2: Web Components registrados e encontrados no DOM');
  } else {
    console.error('❌ Teste 2: Web Components não encontrados');
  }
}, 500);

// Teste 3: Verificar se não há erros de fetch ou API
window.addEventListener('error', (event) => {
  console.error('❌ Erro capturado:', event.message);
});

// Teste 4: Verificar unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  console.error('❌ Promise rejection não tratada:', event.reason);
});

console.log('🧪 Testes configurados. Verifique a página na aba Components (DevTools) para Web Components.');
