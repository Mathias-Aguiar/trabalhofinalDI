import { 
  getStarWarsCharacter, 
  getStarWarsFilm, 
  getRandomUser 
} from './api-service.js';
import { 
  clearElement, 
  showErrorNotification, 
  showLoading 
} from './utils.js';

export class ApisPage {
  constructor() {
    this.apisContainer = null;
    this.loadButton = null;
  }

  init() {
    this.apisContainer = document.getElementById('apisContainer');
    this.loadButton = document.getElementById('loadApisButton');

    if (!this.apisContainer || !this.loadButton) {
      console.error('Elementos necessários não encontrados');
      return;
    }

    this.loadButton.addEventListener('click', () => this.loadApis());

    this.loadApis();
  }

  async loadApis() {
    this.loadButton.disabled = true;
    showLoading(this.apisContainer, 'Carregando dados de 3 APIs diferentes...');

    try {
      const [characterRes, filmRes, userRes] = await Promise.all([
        getStarWarsCharacter(1),
        getStarWarsFilm(1),
        getRandomUser(),
      ]);

      if (!characterRes.success) {
        throw new Error(`Erro ao buscar personagem Star Wars: ${characterRes.error}`);
      }
      if (!filmRes.success) {
        throw new Error(`Erro ao buscar filme Star Wars: ${filmRes.error}`);
      }
      if (!userRes.success) {
        throw new Error(`Erro ao buscar usuário aleatório: ${userRes.error}`);
      }

      this.displayApisResponse({
        character: characterRes.data,
        film: filmRes.data,
        user: userRes.data,
      });
    } catch (error) {
      console.error('Erro ao carregar APIs:', error);
      showErrorNotification(this.apisContainer, error.message);
    } finally {
      this.loadButton.disabled = false;
    }
  }

  displayApisResponse(data) {
    clearElement(this.apisContainer);

    const responseHTML = `
      <article style="background-color: #d6eaf8; border-left: 4px solid #3498db;">
        <h3>✅ APIs Carregadas com Sucesso!</h3>
        <p>Os dados de 3 APIs diferentes foram obtidos simultaneamente usando <strong>Promise.all</strong>.</p>
      </article>

      <!-- API 1: Star Wars Character -->
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">⭐ API 1: Personagem Star Wars</h3>
          <span class="success-badge">✓ Ativa</span>
        </div>
        <p><strong>URL:</strong> https://swapi.dev/api/people/1/</p>
        <p><strong>Descrição:</strong> Retorna informações sobre um personagem do universo Star Wars.</p>
        
        <div class="grid-2">
          <div>
            <div class="label">Nome:</div>
            <div class="value">${this.escapeHtml(data.character.name || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Altura:</div>
            <div class="value">${data.character.height || 'N/A'} cm</div>
          </div>
          <div>
            <div class="label">Peso:</div>
            <div class="value">${data.character.mass || 'N/A'} kg</div>
          </div>
          <div>
            <div class="label">Cor do Cabelo:</div>
            <div class="value">${this.escapeHtml(data.character.hair_color || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Cor da Pele:</div>
            <div class="value">${this.escapeHtml(data.character.skin_color || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Ano de Nascimento:</div>
            <div class="value">${data.character.birth_year || 'N/A'}</div>
          </div>
        </div>

        <div class="label">Filmes do Personagem:</div>
        <div class="value">
          <p>${this.escapeHtml(data.character.films?.length || 0)} filme(s)</p>
        </div>
      </article>

      <!-- API 2: Star Wars Film -->
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">🎬 API 2: Filme Star Wars</h3>
          <span class="success-badge">✓ Ativa</span>
        </div>
        <p><strong>URL:</strong> https://swapi.dev/api/films/1/</p>
        <p><strong>Descrição:</strong> Retorna informações sobre um filme do universo Star Wars.</p>
        
        <div class="grid-2">
          <div>
            <div class="label">Título:</div>
            <div class="value"><strong>${this.escapeHtml(data.film.title || 'N/A')}</strong></div>
          </div>
          <div>
            <div class="label">Episode:</div>
            <div class="value">${data.film.episode_id || 'N/A'}</div>
          </div>
          <div>
            <div class="label">Diretor:</div>
            <div class="value">${this.escapeHtml(data.film.director || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Produtor:</div>
            <div class="value">${this.escapeHtml(data.film.producer || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Data de Lançamento:</div>
            <div class="value">${data.film.release_date || 'N/A'}</div>
          </div>
          <div>
            <div class="label">Personagens:</div>
            <div class="value">${data.film.characters?.length || 0} personagens</div>
          </div>
        </div>

        <div class="label">Sinopse:</div>
        <div class="value">${this.escapeHtml(data.film.opening_crawl || 'N/A')}</div>
      </article>

      <!-- API 3: Random User -->
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">👤 API 3: Usuário Aleatório</h3>
          <span class="success-badge">✓ Ativa</span>
        </div>
        <p><strong>URL:</strong> https://randomuser.me/api/</p>
        <p><strong>Descrição:</strong> Retorna informações sobre um usuário aleatório gerado.</p>
        
        <div style="text-align: center; margin: 1rem 0;">
          <img src="${data.user.results[0].picture.large}" alt="Foto do usuário" style="width: 100px; height: 100px; border-radius: 50%; border: 3px solid #3d96d3;">
        </div>

        <div class="grid-2">
          <div>
            <div class="label">Nome Completo:</div>
            <div class="value">${this.escapeHtml(`${data.user.results[0].name.first} ${data.user.results[0].name.last}`)}</div>
          </div>
          <div>
            <div class="label">Gênero:</div>
            <div class="value">${this.escapeHtml(data.user.results[0].gender || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Email:</div>
            <div class="value">${this.escapeHtml(data.user.results[0].email || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Telefone:</div>
            <div class="value">${this.escapeHtml(data.user.results[0].phone || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Nacionalidade:</div>
            <div class="value">${this.escapeHtml((data.user.results[0].nat || 'N/A').toUpperCase())}</div>
          </div>
          <div>
            <div class="label">Idade:</div>
            <div class="value">${data.user.results[0].dob?.age || 'N/A'} anos</div>
          </div>
        </div>

        <div class="grid-2">
          <div>
            <div class="label">País:</div>
            <div class="value">${this.escapeHtml(data.user.results[0].location.country || 'N/A')}</div>
          </div>
          <div>
            <div class="label">Cidade:</div>
            <div class="value">${this.escapeHtml(data.user.results[0].location.city || 'N/A')}</div>
          </div>
        </div>
      </article>

      <!-- Informações sobre Promise.all -->
      <article class="card" style="background-color: #fef9e7; border-left: 4px solid #f39c12;">
        <div class="card-header">
          <h3 class="card-title">📚 Sobre Promise.all</h3>
        </div>
        <p><strong>O que é Promise.all?</strong></p>
        <p>Promise.all é uma função JavaScript que permite executar múltiplas Promises em paralelo. 
           Ele espera que todas as Promises sejam resolvidas antes de retornar o resultado final.
           Isso é mais eficiente do que fazer as requisições uma por uma sequencialmente.</p>
        <p><strong>Vantagem:</strong> Reduz o tempo total de carregamento, pois as 3 APIs são consultadas ao mesmo tempo.</p>
        <p><strong>Tratamento de Erros:</strong> Se qualquer uma das Promises rejeitar, o Promise.all é rejeitado imediatamente.</p>
      </article>
    `;

    this.apisContainer.innerHTML = responseHTML;
  }

  escapeHtml(text) {
    if (!text) return 'N/A';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };
    return String(text).replace(/[&<>"']/g, (m) => map[m]);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const page = new ApisPage();
    page.init();
  });
} else {
  const page = new ApisPage();
  page.init();
}
