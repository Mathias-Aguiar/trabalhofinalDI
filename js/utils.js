export function validateNotEmpty(value, fieldName) {
  if (!value || value.trim().length === 0) {
    return { valid: false, message: `${fieldName} é obrigatório` };
  }
  return { valid: true };
}

export function validateMinLength(value, minLength, fieldName) {
  if (value.trim().length < minLength) {
    return { valid: false, message: `${fieldName} deve ter pelo menos ${minLength} caracteres` };
  }
  return { valid: true };
}

export function clearElement(element) {
  if (element) {
    element.innerHTML = '';
  }
}

export function createElement(tag, className = '', content = '') {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (content) {
    element.innerHTML = content;
  }
  return element;
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + '...';
}

export function showErrorNotification(container, message) {
  clearElement(container);
  const errorDiv = createElement('div', 'error-notification', `
    <article style="border-left: 4px solid #e74c3c; background-color: #fadbd8;">
      <p><strong>❌ Erro:</strong> ${message}</p>
    </article>
  `);
  container.appendChild(errorDiv);
}

export function showSuccessNotification(container, message) {
  clearElement(container);
  const successDiv = createElement('div', 'success-notification', `
    <article style="border-left: 4px solid #27ae60; background-color: #d5f4e6;">
      <p><strong>✅ Sucesso:</strong> ${message}</p>
    </article>
  `);
  container.appendChild(successDiv);
}

export function showLoading(container, message = 'Carregando...') {
  clearElement(container);
  const loadingDiv = createElement('div', 'loading-notification', `
    <article style="border-left: 4px solid #3498db; background-color: #d6eaf8;">
      <p><strong>⏳ ${message}</strong></p>
    </article>
  `);
  container.appendChild(loadingDiv);
}
