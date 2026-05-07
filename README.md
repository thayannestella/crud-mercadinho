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

---

## ☁️ Como dar Deploy na aplicação (Gratuitamente no Render)

Como a aplicação já está dividida (o backend serve as pastas do frontend automaticamente) e nós já criamos o arquivo `render.yaml`, o processo de deploy no Render é extremamente simples!

### Passo 1: Subir o código para o GitHub
1. Crie uma conta no [GitHub](https://github.com/), caso não tenha.
2. Crie um novo repositório público ou privado.
3. Envie (faça o *push*) de todos os arquivos deste projeto para esse repositório no GitHub.

### Passo 2: Configurar o Render
1. Acesse o site do [Render](https://render.com/) e crie sua conta logando com o próprio GitHub.
2. No canto superior direito do seu painel do Render, clique em **"New +"**.
3. No menu suspenso que aparecer, selecione a opção **"Blueprint"**.
4. O Render vai pedir permissão para acessar os seus repositórios do GitHub. Dê a permissão e selecione o repositório onde você subiu o seu código.
5. Clique em **"Connect"**.

### Passo 3: Variáveis de Ambiente e Sucesso!
O Render vai ler automaticamente o arquivo `render.yaml` que deixamos pronto na raiz do projeto e saberá que precisa instalar o Node, rodar o `npm install` e dar `npm start` na pasta do backend.

- A única coisa que o Render vai te perguntar nessa tela é o valor da variável de ambiente `MONGO_URI`. 
- Você deve colar lá a mesma URL do banco de dados (aquela longa do `mongodb://...` que usamos no arquivo `.env` local).
- Em seguida, clique em **"Apply"** ou **"Create"**.

Pronto! O Render vai carregar uma tela preta de terminal mostrando o código sendo compilado. Assim que terminar, ele te dará o **link oficial do seu site no ar**.
