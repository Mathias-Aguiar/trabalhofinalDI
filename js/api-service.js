export async function fetchWithErrorHandling(url, options = {}) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} - ${response.statusText}`);
    }
    
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao buscar dados:', error);
    return { success: false, error: error.message };
  }
}

export async function createPost(title, body, userId = 1) {
  if (!title || !body) {
    return { success: false, error: 'Título e conteúdo são obrigatórios' };
  }

  return fetchWithErrorHandling('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: title.trim(),
      body: body.trim(),
      userId: userId,
    }),
  });
}

export async function getStarWarsCharacter(characterId = 1) {
  if (!characterId || isNaN(characterId) || characterId < 1) {
    return { success: false, error: 'ID do personagem inválido' };
  }

  return fetchWithErrorHandling(`https://swapi.dev/api/people/${characterId}/`);
}

export async function getStarWarsFilm(filmId = 1) {
  if (!filmId || isNaN(filmId) || filmId < 1) {
    return { success: false, error: 'ID do filme inválido' };
  }

  return fetchWithErrorHandling(`https://swapi.dev/api/films/${filmId}/`);
}

export async function getRandomUser() {
  return fetchWithErrorHandling('https://randomuser.me/api/');
}

export async function getCEPInfo(cep) {
  if (!cep) {
    return { success: false, error: 'CEP é obrigatório' };
  }

  // Validar formato básico de CEP
  const cleanCep = cep.replace(/\D/g, '');
  if (cleanCep.length !== 8) {
    return { success: false, error: 'CEP deve conter 8 dígitos' };
  }

  return fetchWithErrorHandling(`https://brasilapi.com.br/api/cep/v1/${cleanCep}`);
}

export async function getCarBrands() {
  return fetchWithErrorHandling('https://deividfortuna.github.io/fipe/api/v1/carros/marcas');
}

export async function fetchMultipleApis() {
  try {
    const [characterRes, filmRes, userRes] = await Promise.all([
      getStarWarsCharacter(1),
      getStarWarsFilm(1),
      getRandomUser(),
    ]);

    return {
      success: true,
      data: {
        character: characterRes,
        film: filmRes,
        user: userRes,
      },
    };
  } catch (error) {
    console.error('Erro ao buscar múltiplas APIs:', error);
    return { success: false, error: error.message };
  }
}
