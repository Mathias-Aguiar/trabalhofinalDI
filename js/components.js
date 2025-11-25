export class AppHeader extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
        }
        header {
          background-color: #1a5f7a;
          color: #ffffff;
          padding: 2rem 1rem;
          text-align: center;
          margin-bottom: 1rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
        h1 {
          margin: 0;
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
      </style>
      <header>
        <h1>🌐 API Hub - Explorador de Dados</h1>
      </header>
    `;
  }
}

export class AppMenu extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
        }
        nav {
          background-color: #0d3d56;
          padding: 0;
          margin: 0 0 1.5rem 0;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
        }
        nav ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
        }
        nav li {
          margin: 0;
          flex: 0 0 auto;
        }
        nav a {
          display: block;
          padding: 1rem 1.5rem;
          color: #ffffff;
          text-decoration: none;
          transition: all 0.3s ease;
          font-weight: 500;
          border-bottom: 3px solid transparent;
        }
        nav a:hover {
          background-color: #1a5f7a;
          border-bottom-color: #ffc107;
        }
        nav a.active {
          background-color: #2a8fb0;
          border-bottom-color: #ffc107;
          font-weight: 700;
        }
      </style>
      <nav>
        <ul>
          <li><a href="index.html" id="link-home">📝 Criar Post</a></li>
          <li><a href="apis.html" id="link-apis">🔍 Explorar APIs</a></li>
        </ul>
      </nav>
    `;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = shadow.querySelectorAll('a');
    links.forEach(link => {
      if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
      }
    });
  }
}

export class AppFooter extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
        }
        footer {
          background-color: #0d3d56;
          color: #ffffff;
          padding: 2rem 1rem;
          text-align: center;
          margin-top: 3rem;
          border-top: 3px solid #2a8fb0;
          box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
        }
        p {
          margin: 0.5rem 0;
          font-size: 0.95rem;
        }
        strong {
          font-weight: 700;
        }
        a {
          color: #ffc107;
          text-decoration: none;
          font-weight: 600;
        }
        a:hover {
          text-decoration: underline;
        }
      </style>
      <footer>
        <p>&copy; 2025 API Hub - Trabalho de JavaScript</p>
        <p>Desenvolvido com <strong>Web Components</strong> e <strong>Pico CSS</strong></p>
        <p>APIs: JSONPlaceholder, Star Wars SWAPI, Random User, BrasilAPI</p>
      </footer>
    `;
  }
}

customElements.define('app-header', AppHeader);
customElements.define('app-menu', AppMenu);
customElements.define('app-footer', AppFooter);
