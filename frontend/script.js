const baseUrl = 'http://localhost:3000/api/users';
const productsUrl = 'http://localhost:3000/api/products';

// ==========================================
// VIEW ROUTING
// ==========================================
const views = {
  login: document.getElementById('loginView'),
  dashboard: document.getElementById('dashboardView'),
  users: document.getElementById('usersView'),
  products: document.getElementById('productsView')
};

function showView(viewName) {
  Object.values(views).forEach(view => {
    if (view) view.classList.add('hidden');
  });
  if (views[viewName]) {
    views[viewName].classList.remove('hidden');
  }
}

function checkAuth() {
  if (getToken()) {
    showView('dashboard');
    loadDashboardData();
  } else {
    showView('login');
  }
}

window.addEventListener('DOMContentLoaded', checkAuth);

document.getElementById('goUsersBtn').addEventListener('click', () => showView('users'));
document.getElementById('goProductsBtn').addEventListener('click', () => {
  showView('products');
  loadProductsList();
});
document.querySelectorAll('.backToDashboardBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    showView('dashboard');
    loadDashboardData();
  });
});

// ==========================================
// UTILS & AUTH
// ==========================================
function getToken() { return localStorage.getItem('token'); }
function setToken(token) { localStorage.setItem('token', token); }
function clearToken() { localStorage.removeItem('token'); }

function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} - ${hours}:${minutes}`;
}

async function request(url, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(url, { ...options, headers });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erro na requisição.');
  return data;
}

// ==========================================
// UI RENDER (ACCORDIONS)
// ==========================================
function toggleAccordion(event) {
  const content = event.currentTarget.nextElementSibling;
  content.style.display = content.style.display === 'block' ? 'none' : 'block';
}

function createAccordionItem(headerHtml, contentHtml) {
  const item = document.createElement('div');
  item.className = 'accordion-item';

  const header = document.createElement('div');
  header.className = 'accordion-header';
  header.innerHTML = headerHtml;
  header.addEventListener('click', toggleAccordion);

  const content = document.createElement('div');
  content.className = 'accordion-content';
  content.innerHTML = contentHtml;

  item.appendChild(header);
  item.appendChild(content);
  return item;
}

// ==========================================
// DATA LOADING
// ==========================================
async function loadDashboardData() {
  try {
    // Carregar Perfil
    const profile = await request(`${baseUrl}/me`);
    const profileContainer = document.getElementById('profileContainer');
    profileContainer.innerHTML = `
      <p><strong>id:</strong> ${profile._id}</p>
      <p><strong>nome:</strong> ${profile.name}</p>
      <p><strong>e-mail:</strong> ${profile.email}</p>
      <p><strong>função:</strong> ${profile.role}</p>
      <p><strong>criado dia:</strong> ${formatDate(profile.createdAt)}</p>
      <p><strong>última atualização:</strong> ${formatDate(profile.updatedAt)}</p>
    `;

    // Carregar Usuários
    const users = await request(baseUrl);
    const usersContainer = document.getElementById('usersListContainer');
    usersContainer.innerHTML = '';
    
    users.forEach(u => {
      const header = `<span>${u.name}</span> <span style="font-size:10px;">▼</span>`;
      const content = `
        <p><strong>id:</strong> ${u._id}</p>
        <p><strong>nome:</strong> ${u.name}</p>
        <p><strong>e-mail:</strong> ${u.email}</p>
        <p><strong>função:</strong> ${u.role}</p>
        <p><strong>criado dia:</strong> ${formatDate(u.createdAt)}</p>
        <p><strong>última atualização:</strong> ${formatDate(u.updatedAt)}</p>
      `;
      usersContainer.appendChild(createAccordionItem(header, content));
    });

  } catch (error) {
    console.error(error);
  }
}

async function loadProductsList() {
  try {
    const products = await request(productsUrl);
    const container = document.getElementById('productsListContainer');
    container.innerHTML = '';

    if (products.length === 0) {
      container.innerHTML = 'Nenhum produto cadastrado.';
      return;
    }

    products.forEach(p => {
      const priceStr = `R$ ${p.price.toFixed(2).replace('.', ',')}`;
      const header = `<span>${p.name}</span> <span>${priceStr} <span style="font-size:10px; margin-left:8px;">▼</span></span>`;
      
      let userName = p.user ? p.user.name : 'Desconhecido';
      
      const content = `
        <p><strong>id:</strong> ${p._id}</p>
        <p><strong>nome:</strong> ${p.name}</p>
        <p><strong>descrição:</strong> ${p.description}</p>
        <p><strong>preço:</strong> ${priceStr}</p>
        <p><strong>cadastrado por:</strong> ${userName}</p>
        <p><strong>criado dia:</strong> ${formatDate(p.createdAt)}</p>
        <p><strong>última atualização:</strong> ${formatDate(p.updatedAt)}</p>
        <div class="inline-actions">
          <button class="btn-small btn-secondary" onclick="fillUpdateProduct('${p._id}', '${p.name.replace(/'/g, "\\'")}', '${p.description.replace(/'/g, "\\'")}', ${p.price})">Atualizar</button>
          <button class="btn-small danger" onclick="deleteProductInline('${p._id}')">Excluir</button>
        </div>
      `;
      container.appendChild(createAccordionItem(header, content));
    });
  } catch (error) {
    console.error(error);
  }
}

window.fillUpdateProduct = function(id, name, desc, price) {
  document.getElementById('updateProdId').value = id;
  document.getElementById('updateProdName').value = name;
  document.getElementById('updateProdDesc').value = desc;
  document.getElementById('updateProdPrice').value = price;
  document.getElementById('updateProductSection').scrollIntoView({behavior: 'smooth'});
}

window.deleteProductInline = async function(id) {
  if (!confirm('Deseja realmente excluir este produto?')) return;
  try {
    const data = await request(`${productsUrl}/${id}`, { method: 'DELETE' });
    alert(data.message || 'Produto excluído com sucesso.');
    loadProductsList();
  } catch (error) {
    alert(error.message);
  }
}

// ==========================================
// FORM EVENTS
// ==========================================

// Auth
document.getElementById('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const payload = {
      email: document.getElementById('loginEmail').value,
      password: document.getElementById('loginPassword').value
    };
    const data = await request(`${baseUrl}/login`, { method: 'POST', body: JSON.stringify(payload) });
    setToken(data.token);
    event.target.reset();
    checkAuth();
  } catch (error) {
    alert('Erro no Login: ' + error.message);
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  clearToken();
  checkAuth();
  alert('Sessão encerrada com sucesso.');
});

// Users
document.getElementById('registerForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const payload = {
      name: document.getElementById('registerName').value,
      email: document.getElementById('registerEmail').value,
      password: document.getElementById('registerPassword').value,
      role: document.getElementById('registerRole').value
    };
    const data = await request(`${baseUrl}/register`, { method: 'POST', body: JSON.stringify(payload) });
    alert(data.message || 'Usuário cadastrado com sucesso.');
    event.target.reset();
    loadDashboardData();
  } catch (error) {
    alert(error.message);
  }
});

document.getElementById('updateForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const userId = document.getElementById('updateId').value;
    const name = document.getElementById('updateName').value;
    const email = document.getElementById('updateEmail').value;
    const role = document.getElementById('updateRole').value;
    const payload = {};
    if (name) payload.name = name;
    if (email) payload.email = email;
    if (role) payload.role = role;

    const data = await request(`${baseUrl}/${userId}`, { method: 'PUT', body: JSON.stringify(payload) });
    alert(data.message || 'Usuário atualizado.');
    event.target.reset();
    loadDashboardData();
  } catch (error) {
    alert(error.message);
  }
});

document.getElementById('passwordForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const userId = document.getElementById('passwordId').value;
    const payload = { password: document.getElementById('newPassword').value };
    const data = await request(`${baseUrl}/${userId}/password`, { method: 'PATCH', body: JSON.stringify(payload) });
    alert(data.message || 'Senha atualizada com sucesso.');
    event.target.reset();
  } catch (error) {
    alert(error.message);
  }
});

document.getElementById('deleteForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const userId = document.getElementById('deleteId').value;
    const data = await request(`${baseUrl}/${userId}`, { method: 'DELETE' });
    alert(data.message || 'Usuário removido.');
    event.target.reset();
    loadDashboardData();
  } catch (error) {
    alert(error.message);
  }
});

// Products
document.getElementById('createProductForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const payload = {
      name: document.getElementById('prodName').value,
      description: document.getElementById('prodDesc').value,
      price: parseFloat(document.getElementById('prodPrice').value)
    };
    const data = await request(productsUrl, { method: 'POST', body: JSON.stringify(payload) });
    alert(data.message || 'Produto criado com sucesso.');
    event.target.reset();
    loadProductsList();
  } catch (error) {
    alert(error.message);
  }
});

document.getElementById('updateProductForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const prodId = document.getElementById('updateProdId').value;
    const payload = {};
    const name = document.getElementById('updateProdName').value;
    const desc = document.getElementById('updateProdDesc').value;
    const price = document.getElementById('updateProdPrice').value;

    if (name) payload.name = name;
    if (desc) payload.description = desc;
    if (price) payload.price = parseFloat(price);

    const data = await request(`${productsUrl}/${prodId}`, { method: 'PUT', body: JSON.stringify(payload) });
    alert(data.message || 'Produto atualizado.');
    event.target.reset();
    loadProductsList();
  } catch (error) {
    alert(error.message);
  }
});

// ==========================================
// PWA
// ==========================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW falhou:', err));
  });
}
