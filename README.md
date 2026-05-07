# CRUD de Mercadinho (PWA + Node.js)

Uma aplicação Fullstack moderna, estilo Single Page Application (SPA), voltada para o gerenciamento de usuários e produtos de um mercadinho. Conta com um visual limpo em Rosa e Azul Pastel.

## 🚀 Tecnologias Utilizadas

- **Frontend:** HTML, CSS, Vanilla JavaScript, PWA (Progressive Web App).
- **Backend:** Node.js, Express.
- **Banco de Dados:** MongoDB (com Mongoose).
- **Segurança:** Autenticação via JWT e senhas criptografadas com bcrypt.

---

## 💻 Como executar o projeto localmente na sua máquina

Para que outra pessoa consiga rodar o projeto na própria máquina, ela precisará ter o [Node.js](https://nodejs.org/) instalado.

Siga o passo-a-passo abaixo no terminal:

### 1. Clone ou baixe o projeto e entre na pasta do backend

```bash
cd backend
```

### 2. Instale todas as dependências necessárias

```bash
npm install
```

### 3. Configure a Conexão com o Banco de Dados

Dentro da pasta `backend`, crie um arquivo chamado `.env`.
Dentro dele, você deve colocar a sua URL de conexão do MongoDB e a chave secreta JWT (exatamente como configuramos antes):

```env
MONGO_URI=mongodb://[SUA_URL_AQUI]/aplicacao-pet?ssl=true&replicaSet=atlas-b8kxms-shard-0&authSource=admin&appName=aplicacao-pet
JWT_SECRET=sua_senha_secreta
PORT=3000
```
*(Se usar o MongoDB Atlas com SRV, pode usar o formato `mongodb+srv://...`)*

### 4. Rode a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```
Você verá a mensagem: **"Servidor rodando na porta 3000"** e **"MongoDB conectado com sucesso."**
Nesse momento, o próprio sistema criará automaticamente o seu usuário Administrador.

### 5. Acesse o sistema!

Abra o seu navegador e acesse: [http://localhost:3000](http://localhost:3000)

**Acesso Inicial (Administrador Padrão):**
- **E-mail:** `admin@admin.com`
- **Senha:** `12345678`
