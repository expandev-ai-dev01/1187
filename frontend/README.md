# Sistema de Gerenciamento de Crédito - Frontend

## Descrição

Sistema para financeira de CP e CDC focado no gerenciamento de carteira de crédito, cadastro de clientes e controle de vendas.

## Tecnologias

- React 18.3.1
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router DOM 6.26.2
- TanStack Query 5.59.20
- Zustand 5.0.1
- React Hook Form 7.53.1
- Zod 3.23.8

## Estrutura do Projeto

```
src/
├── app/                    # Configuração da aplicação
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Componente raiz
│   ├── providers.tsx      # Providers globais
│   └── router.tsx         # Configuração de rotas
├── core/                   # Componentes e lógica compartilhada
│   ├── components/        # Componentes UI reutilizáveis
│   ├── contexts/          # Contextos globais
│   ├── lib/               # Configurações de bibliotecas
│   ├── types/             # Tipos globais
│   └── utils/             # Funções utilitárias
├── domain/                 # Domínios de negócio (a serem implementados)
├── pages/                  # Páginas da aplicação
│   ├── layouts/           # Layouts compartilhados
│   ├── Welcome/           # Página inicial
│   ├── Login/             # Página de login
│   ├── Dashboard/         # Dashboard principal
│   └── NotFound/          # Página 404
└── assets/                 # Recursos estáticos
    └── styles/            # Estilos globais
```

## Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Configurar variáveis de ambiente no .env
```

## Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## Variáveis de Ambiente

- `VITE_API_URL`: URL base da API (padrão: http://localhost:3000)
- `VITE_API_VERSION`: Versão da API (padrão: v1)
- `VITE_API_TIMEOUT`: Timeout das requisições em ms (padrão: 30000)

## Arquitetura

### Roteamento

O sistema utiliza React Router DOM com lazy loading para otimização de performance. As rotas são configuradas em `src/app/router.tsx`.

### Estado Global

- **TanStack Query**: Gerenciamento de estado do servidor (cache, sincronização)
- **Zustand**: Estado global da aplicação (quando necessário)
- **Context API**: Autenticação e temas

### API Client

O sistema utiliza dois clientes HTTP configurados:

- `publicClient`: Para endpoints públicos (/api/v1/external)
- `authenticatedClient`: Para endpoints autenticados (/api/v1/internal)

### Componentes

Todos os componentes seguem a estrutura:

```
ComponentName/
├── main.tsx      # Implementação
├── types.ts      # Tipos TypeScript
├── variants.ts   # Variantes de estilo
└── index.ts      # Exports
```

## Próximos Passos

Esta é a estrutura base do frontend. As próximas implementações incluirão:

1. Domínio de clientes (customer)
2. Domínio de vendas (sales)
3. Domínio de carteira (portfolio)
4. Dashboard analítico
5. Relatórios

## Convenções de Código

- Use TypeScript para todos os arquivos
- Siga os padrões ESLint configurados
- Componentes em PascalCase
- Hooks customizados com prefixo `use`
- Arquivos de tipos com sufixo `.types.ts`
- Estilos com TailwindCSS
- Commits semânticos (feat, fix, docs, etc.)

## Suporte

Para dúvidas ou problemas, consulte a documentação ou entre em contato com a equipe de desenvolvimento.