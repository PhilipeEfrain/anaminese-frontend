# Anamnese Frontend

Sistema de gerenciamento veterinário - Interface Frontend

## 🚀 Configuração

### Pré-requisitos

- Node.js 18+ instalado
- Backend rodando em `http://localhost:3080`

### Instalação

1. Instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente:

```bash
cp .env.example .env.local
```

O arquivo `.env.local` já está configurado com:

```
NEXT_PUBLIC_API_URL=http://localhost:3080
```

### Executar o projeto

```bash
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## 📋 Funcionalidades Implementadas

### ✅ Autenticação

- Login de veterinários
- Gerenciamento de tokens (access + refresh)
- Proteção de rotas
- Logout

### ✅ Dashboard

- Listagem de clientes em tabela
- Exibição de informações: nome, email, telefone, endereço e quantidade de pets
- Interface responsiva com Chakra UI

## 🔧 Estrutura do Projeto

```
src/
├── app/
│   ├── login/          # Página de login
│   ├── dashboard/      # Dashboard principal
│   ├── layout.tsx      # Layout global
│   └── providers.tsx   # Providers (Chakra + Auth)
├── components/         # Componentes reutilizáveis
├── contexts/
│   └── AuthContext.tsx # Contexto de autenticação
├── services/
│   ├── api.ts          # Cliente Axios configurado
│   └── auth.service.ts # Serviços de autenticação
└── types/
    └── index.ts        # Tipos TypeScript
```

## 🎨 Tecnologias

- **Next.js 16** - Framework React
- **TypeScript** - Tipagem estática
- **Chakra UI 3** - Biblioteca de componentes
- **Axios** - Cliente HTTP
- **React 19** - Biblioteca UI

## 📝 Uso

### Login

1. Acesse `http://localhost:3000`
2. Você será redirecionado para `/login`
3. Entre com suas credenciais de veterinário:
   - Email
   - Senha

### Dashboard

Após o login, você será redirecionado para o dashboard onde poderá:

- Ver lista de todos os clientes cadastrados
- Visualizar informações dos clientes
- Acessar ações de visualização e edição

## 🔐 Autenticação

O sistema utiliza JWT para autenticação:

- **Access Token**: expira em 1 hora
- **Refresh Token**: expira em 7 dias
- Renovação automática do access token quando expira

Tokens são armazenados no `localStorage` do navegador.

## 🚧 Próximos Passos

- [ ] Implementar CRUD completo de clientes
- [ ] Implementar gerenciamento de pets
- [ ] Implementar visualização de anamneses
- [ ] Adicionar filtros e busca na tabela
- [ ] Implementar paginação
- [ ] Adicionar formulários de criação/edição

## 📄 Licença

Este projeto é privado.
