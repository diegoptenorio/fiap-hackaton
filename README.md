# Rumo · Hackathon FIAP

App Web e Mobile para a família acompanhar e gamificar a rotina de crianças e adolescentes da FIAP School, sem punição e com acessibilidade de verdade.

- **Documentação:** [`docs/`](docs/README.md)
- **Telas do protótipo:** [`docs/telas.md`](docs/telas.md)
- **Requisitos e rastreabilidade:** [`docs/rastreabilidade.md`](docs/rastreabilidade.md)

## Como rodar

Requisitos: Node 22 e pnpm 10 (`corepack enable`).

```bash
pnpm install          # instala o monorepo
pnpm verificar        # lint, tipos e testes
pnpm dev:web          # web em http://localhost:3000
pnpm dev:mobile       # mobile: escaneie o QR code com o Expo Go
```

Sem configurar nada, os apps usam **dados de exemplo em memória** (família Souza do protótipo). Para usar o Supabase, copie `.env.example` (instruções no arquivo) e aplique `supabase/migrations` e `supabase/seed.sql` no seu projeto.

## Estrutura

| Pasta | O que tem |
|---|---|
| `apps/web` | Next.js |
| `apps/mobile` | Expo (React Native) |
| `packages/domain` | Regras de negócio puras, com testes |
| `packages/application` | Casos de uso e portas (Clean Architecture) |
| `packages/infra` | Adaptadores: memória e Supabase |
| `packages/tokens` | Design system (cores, tipografia, temas) |
| `supabase` | Banco: tabelas, segurança por família (RLS) e dados de exemplo |
| `docs` | Documentação, protótipos e rastreabilidade |
