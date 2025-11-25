import { createPost, getRandomUser } from './api-service.js';
import { 
  validateNotEmpty, 
  validateMinLength, 
  clearElement, 
  showErrorNotification, 
  showSuccessNotification,
  showLoading,
  truncateText 
} from './utils.js';

export class PostPage {
  constructor() {
    this.formElement = null;
    this.responseContainer = null;
  }

  init() {
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.formElement = document.getElementById('postForm');
    this.responseContainer = document.getElementById('responseContainer');

    if (!this.formElement) {
      console.error('Formulário não encontrado');
      return;
    }

    this.formElement.addEventListener('submit', (e) => this.handleFormSubmit(e));
  }

  async handleFormSubmit(e) {
    e.preventDefault();

    const titleInput = document.getElementById('postTitle');
    const bodyInput = document.getElementById('postBody');
    const title = titleInput?.value || '';
    const body = bodyInput?.value || '';

    const titleValidation = validateNotEmpty(title, 'Título');
    if (!titleValidation.valid) {
      showErrorNotification(this.responseContainer, titleValidation.message);
      titleInput?.focus();
      return;
    }

    const titleLengthValidation = validateMinLength(title, 3, 'Título');
    if (!titleLengthValidation.valid) {
      showErrorNotification(this.responseContainer, titleLengthValidation.message);
      titleInput?.focus();
      return;
    }

    const bodyValidation = validateNotEmpty(body, 'Conteúdo');
    if (!bodyValidation.valid) {
      showErrorNotification(this.responseContainer, bodyValidation.message);
      bodyInput?.focus();
      return;
    }

    const bodyLengthValidation = validateMinLength(body, 10, 'Conteúdo');
    if (!bodyLengthValidation.valid) {
      showErrorNotification(this.responseContainer, bodyLengthValidation.message);
      bodyInput?.focus();
      return;
    }

    showLoading(this.responseContainer, 'Enviando seu post...');

    const result = await createPost(title, body);

    if (result.success) {
      this.displaySuccessResponse(result.data);
      this.formElement.reset();
    } else {
      showErrorNotification(this.responseContainer, result.error || 'Erro ao enviar o post');
    }
  }

  displaySuccessResponse(data) {
    clearElement(this.responseContainer);

    const responseHTML = `
      <article style="background-color: #d5f4e6; border-left: 4px solid #27ae60;">
        <h3>✅ Post Criado com Sucesso!</h3>
        <p>Seu post foi enviado para a API e recebeu um ID único.</p>
      </article>

      <div class="grid-2">
        <article class="card">
          <div class="card-header">
            <h3 class="card-title">📝 Dados do Post</h3>
          </div>
          <div class="label">ID do Post:</div>
          <div class="value"><strong>#${data.id}</strong></div>
          
          <div class="label">Título:</div>
          <div class="value">${this.escapeHtml(data.title)}</div>
          
          <div class="label">Conteúdo:</div>
          <div class="value">${this.escapeHtml(data.body)}</div>
          
          <div class="label">ID do Usuário:</div>
          <div class="value">${data.userId}</div>
        </article>

        <article class="card">
          <div class="card-header">
            <h3 class="card-title">ℹ️ Informações Adicionais</h3>
          </div>
          <p><strong>Função Realizada:</strong> POST</p>
          <p><strong>URL da API:</strong> https://jsonplaceholder.typicode.com/posts</p>
          <p><strong>Tipo de Resposta:</strong> JSON</p>
          <p><strong>Status:</strong> <span class="success-badge">✓ Sucesso</span></p>
          <p><strong>Método:</strong> HTTP POST com dados em JSON</p>
        </article>
      </div>

      <article class="card">
        <div class="card-header">
          <h3 class="card-title">🔍 Resposta Completa (JSON)</h3>
        </div>
        <pre><code>${this.formatJson(data)}</code></pre>
      </article>
    `;

    this.responseContainer.innerHTML = responseHTML;
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  formatJson(obj) {
    return JSON.stringify(obj, null, 2);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const page = new PostPage();
    page.init();
  });
} else {
  const page = new PostPage();
  page.init();
}
