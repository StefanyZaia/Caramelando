const STORAGE_KEYS = {
  animals: 'caramelando.animals',
  users: 'caramelando.users',
  institutions: 'caramelando.institutions',
  session: 'caramelando.session',
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true' || !import.meta.env.VITE_API_URL;

function getStoredSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.session));
  } catch {
    return null;
  }
}

async function request(endpoint, options = {}) {
  // Se estiver usando mocks, retorna dados locais
  if (USE_MOCKS) {
    return mockRequest(endpoint, options);
  }

  const session = getStoredSession();
  const headers = {
    'Content-Type': 'application/json',
    ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.message || 'Erro na requisição');
  }

  return data;
}

// Funções mockadas (versão anterior)
function delay(data, ms = 300) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), ms);
  });
}

function fail(message, status = 400) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

function generateId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function readList(key, defaultValue = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function writeList(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function seedStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.animals)) {
    const defaultAnimals = [
      {
        id: "animal-1",
        nome: "Thor",
        especie: "Cachorro",
        idadeEstimada: 2,
        porte: "Medio",
        sexo: "Macho",
        status: "DISPONIVEL",
        castrado: true,
        vacinado: true,
        descricao: "Muito brincalhao, sociavel e adora criancas.",
        fotosUrl: ["https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900"],
        instituicaoId: "inst-1",
        instituicaoNome: "ONG Patinhas Solidarias",
        contatoWhatsapp: "5567999999999",
        cidade: "Campo Grande",
        estado: "MS",
      },
      {
        id: "animal-2",
        nome: "Luna",
        especie: "Gato",
        idadeEstimada: 1,
        porte: "Pequeno",
        sexo: "Femea",
        status: "DISPONIVEL",
        castrado: true,
        vacinado: true,
        descricao: "Calma, se adapta bem a apartamento e gosta de colo.",
        fotosUrl: ["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900"],
        instituicaoId: "inst-1",
        instituicaoNome: "ONG Patinhas Solidarias",
        contatoWhatsapp: "5567977777777",
        cidade: "Campo Grande",
        estado: "MS",
      },
    ];
    writeList(STORAGE_KEYS.animals, defaultAnimals);
  }

  if (!localStorage.getItem(STORAGE_KEYS.institutions)) {
    const defaultInstitutions = [
      {
        id: "inst-1",
        razaoSocial: "ONG Patinhas Solidarias",
        cnpj: "12.345.678/0001-90",
        estado: "MS",
        email: "contato@patinhas.org",
        senha: "123456",
        documentoVerificacao: "estatuto-social.pdf",
        statusCadastro: "APROVADO",
      },
    ];
    writeList(STORAGE_KEYS.institutions, defaultInstitutions);
  }

  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    const defaultUsers = [
      {
        id: "user-1",
        nomeCompleto: "Ana Souza",
        email: "ana@email.com",
        senha: "123456",
        telefone: "(67) 99999-8888",
        cidade: "Campo Grande",
        estado: "MS",
        bio: "Apaixonada por animais, com interesse em adocao responsavel e apoio a ONGs locais.",
        preferenciaAdocao: "Cachorros de porte pequeno e medio",
      },
    ];
    writeList(STORAGE_KEYS.users, defaultUsers);
  }
}

async function mockRequest(endpoint, options = {}) {
  // Inicializar dados se necessário
  seedStorage();

  const { method = 'GET', body } = options;
  // Se body já for um objeto, use diretamente, senão faça parse
  const data = typeof body === 'string' ? JSON.parse(body) : body || {};

  // Simular diferentes endpoints
  if (endpoint === '/auth/register') {
    return mockRegister(data);
  } else if (endpoint === '/auth/login') {
    return mockLogin(data);
  } else if (endpoint.startsWith('/animals') && method === 'GET') {
    if (endpoint === '/animals/institution') {
      return mockGetInstitutionAnimals();
    } else if (endpoint.includes('/animals/') && endpoint !== '/animals/institution') {
      const id = endpoint.split('/').pop();
      return mockGetAnimalById(id);
    } else {
      return mockGetAnimals(endpoint);
    }
  } else if (endpoint === '/animals' && method === 'POST') {
    return mockCreateAnimal(data);
  } else if (endpoint.startsWith('/animals/') && method === 'PUT') {
    const id = endpoint.split('/').pop();
    return mockUpdateAnimal(id, data);
  } else if (endpoint === '/stats') {
    return mockGetStats();
  } else if (endpoint.startsWith('/users/') && method === 'PUT') {
    const id = endpoint.split('/').pop();
    return mockUpdateUserProfile(id, data);
  }

  return delay({});
}

async function mockRegister(data) {
  const institutions = readList(STORAGE_KEYS.institutions, []);
  const users = readList(STORAGE_KEYS.users, []);

  const emailExists =
    institutions.some((item) => item.email === data.email) ||
    users.some((item) => item.email === data.email);

  if (emailExists) {
    fail("Já existe uma conta cadastrada com este e-mail.", 409);
  }

  if (data.tipo === "instituicao") {
    const cnpjExists = institutions.some((item) => item.cnpj === data.cnpj);
    if (cnpjExists) {
      fail("Já existe uma instituição cadastrada com este CNPJ.", 409);
    }

    const newInstitution = {
      id: generateId("inst"),
      ...data,
      statusCadastro: "APROVADO",
    };
    institutions.push(newInstitution);
    writeList(STORAGE_KEYS.institutions, institutions);

    return delay({
      message: "Instituição cadastrada com sucesso.",
      user: {
        id: newInstitution.id,
        tipo: "instituicao",
        nome: newInstitution.razaoSocial,
        email: newInstitution.email,
        statusCadastro: newInstitution.statusCadastro,
      },
    });
  } else {
    const newUser = {
      id: generateId("user"),
      ...data,
    };
    users.push(newUser);
    writeList(STORAGE_KEYS.users, users);

    return delay({
      message: "Conta criada com sucesso.",
      user: {
        id: newUser.id,
        tipo: "usuario",
        nome: newUser.nomeCompleto,
        email: newUser.email,
      },
    });
  }
}

async function mockLogin(data) {
  const institutions = readList(STORAGE_KEYS.institutions, []);
  const users = readList(STORAGE_KEYS.users, []);

  const institution = institutions.find(
    (item) => item.email === data.email && item.senha === data.senha
  );

  if (institution) {
    return delay({
      token: `mock-token-${institution.id}`,
      user: {
        id: institution.id,
        tipo: "instituicao",
        nome: institution.razaoSocial,
        email: institution.email,
        statusCadastro: institution.statusCadastro,
      },
    });
  }

  const user = users.find((item) => item.email === data.email && item.senha === data.senha);

  if (user) {
    return delay({
      token: `mock-token-${user.id}`,
      user: {
        id: user.id,
        tipo: "usuario",
        nome: user.nomeCompleto,
        email: user.email,
        telefone: user.telefone ?? "",
        cidade: user.cidade ?? "",
        estado: user.estado ?? "",
        bio: user.bio ?? "",
        preferenciaAdocao: user.preferenciaAdocao ?? "",
      },
    });
  }

  fail("E-mail ou senha inválidos.", 401);
}

async function mockGetAnimals(endpoint) {
  const animals = readList(STORAGE_KEYS.animals, []);
  const urlParams = new URLSearchParams(endpoint.split('?')[1] || '');
  const search = urlParams.get('search');
  const especie = urlParams.get('especie');
  const status = urlParams.get('status');

  const filtered = animals.filter((animal) => {
    const matchesSearch =
      !search ||
      animal.nome.toLowerCase().includes(search.toLowerCase()) ||
      animal.especie.toLowerCase().includes(search.toLowerCase()) ||
      animal.cidade.toLowerCase().includes(search.toLowerCase());

    const matchesSpecies = !especie || animal.especie === especie;
    const matchesStatus = !status || animal.status === status;

    return matchesSearch && matchesSpecies && matchesStatus;
  });

  return delay(filtered);
}

async function mockGetAnimalById(id) {
  const animals = readList(STORAGE_KEYS.animals, []);
  const animal = animals.find((item) => item.id === id);

  if (!animal) {
    fail("Animal não encontrado.", 404);
  }

  return delay(animal);
}

async function mockGetInstitutionAnimals() {
  const animals = readList(STORAGE_KEYS.animals, []);
  // Retorna todos os animais (simulando que o usuário logado é instituição)
  return delay(animals);
}

async function mockCreateAnimal(data) {
  const animals = readList(STORAGE_KEYS.animals, []);

  const newAnimal = {
    ...data,
    id: generateId("animal"),
    instituicaoId: "inst-1", // Simula instituição logada
    instituicaoNome: "ONG Patinhas Solidarias",
  };

  animals.unshift(newAnimal);
  writeList(STORAGE_KEYS.animals, animals);

  return delay(newAnimal);
}

async function mockUpdateAnimal(id, data) {
  const animals = readList(STORAGE_KEYS.animals, []);
  const index = animals.findIndex((item) => item.id === id);

  if (index === -1) {
    fail("Animal não encontrado.", 404);
  }

  animals[index] = { ...animals[index], ...data };
  writeList(STORAGE_KEYS.animals, animals);

  return delay(animals[index]);
}

async function mockGetStats() {
  const animals = readList(STORAGE_KEYS.animals, []);
  const institutions = readList(STORAGE_KEYS.institutions, []);

  return delay({
    totalAnimals: animals.length,
    totalAdoptions: animals.filter((animal) => animal.status === "ADOTADO").length,
    totalInstitutions: institutions.length,
  });
}

async function mockUpdateUserProfile(id, data) {
  const users = readList(STORAGE_KEYS.users, []);
  const index = users.findIndex((item) => item.id === id);

  if (index === -1) {
    fail("Usuário não encontrado.", 404);
  }

  const emailInUse = users.some(
    (item) => item.id !== id && item.email === data.email
  );

  if (emailInUse) {
    fail("Já existe outra conta usando este e-mail.", 409);
  }

  users[index] = {
    ...users[index],
    ...data,
  };

  writeList(STORAGE_KEYS.users, users);

  const updatedSession = {
    token: `mock-token-${users[index].id}`,
    user: {
      id: users[index].id,
      tipo: "usuario",
      nome: users[index].nomeCompleto,
      email: users[index].email,
      telefone: users[index].telefone ?? "",
      cidade: users[index].cidade ?? "",
      estado: users[index].estado ?? "",
      bio: users[index].bio ?? "",
      preferenciaAdocao: users[index].preferenciaAdocao ?? "",
    },
  };

  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(updatedSession));

  return delay(updatedSession);
}

export async function registerAccount(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export async function loginAccount(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export async function getAnimals(filters = {}) {
  const params = new URLSearchParams();

  if (filters.search) params.set('search', filters.search);
  if (filters.especie) params.set('especie', filters.especie);
  if (filters.status) params.set('status', filters.status);

  return request(`/animals${params.toString() ? `?${params.toString()}` : ''}`);
}

export async function getPlatformStats() {
  return request('/stats');
}

export async function getAnimalById(id) {
  return request(`/animals/${id}`);
}

export async function getInstitutionAnimals(instituicaoId) {
  const query = instituicaoId ? `?institutionId=${encodeURIComponent(instituicaoId)}` : '';
  return request(`/animals/institution${query}`);
}

export async function createAnimal(payload) {
  return request('/animals', {
    method: 'POST',
    body: payload,
  });
}

export async function updateAnimal(id, payload) {
  return request(`/animals/${id}`, {
    method: 'PUT',
    body: payload,
  });
}

export async function getCurrentSession() {
  const rawSession = localStorage.getItem(STORAGE_KEYS.session);
  return rawSession ? JSON.parse(rawSession) : null;
}

export async function saveCurrentSession(session) {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
  return session;
}

export async function clearCurrentSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
  return true;
}

export async function updateUserProfile(userId, payload) {
  return request(`/users/${userId}`, {
    method: 'PUT',
    body: payload,
  });
}
