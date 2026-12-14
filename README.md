# Devoo Web

Frontend da Devoo, uma aplicação para organizar dívidas a receber e a pagar, acompanhar pagamentos e consultar vencimentos.

## Funcionalidades

- Painel com saldos, atividade e próximos vencimentos.
- Registo e acompanhamento de dívidas, pessoas e pagamentos parciais.
- Gestão da conta: nome, e-mail, palavra-passe e eliminação.
- Área administrativa com métricas e listagem de contas.
- Página pública de apresentação em `/apresentacao`.

## Tecnologias

Next.js 14, React 18, TypeScript, Tailwind CSS e Lucide.

## Requisitos

- Node.js e npm.
- A API Devoo e PostgreSQL em execução para autenticação e dados da aplicação.

## Configuração local

Instale as dependências e crie a configuração local:

```bash
npm install
```

Copie `.env.example` para `.env.local` e ajuste `NEXT_PUBLIC_API_URL` se a API não estiver em `http://localhost:3001/api`.

Inicie o frontend na porta 3000:

```bash
npm run dev
```

`next dev` usa `.next-dev`; `next build` e `next start` usam `.next`. A separação impede que o build de produção e o servidor de desenvolvimento sobrescrevam as rotas um do outro. Ambas as execuções compilam o mesmo código-fonte. A causa adicional das páginas antigas era o service worker: guardava ficheiros JavaScript de `/_next/static/` e podia devolver recursos da versão de produção no desenvolvimento. Agora os recursos do Next não são guardados pelo service worker, e em desenvolvimento o registo antigo é removido. Não é necessário apagar caches manualmente. Se a porta 3000 já estiver ocupada por um servidor antigo, encerre esse processo e volte a iniciar `npm run dev`.

Abra [http://localhost:3000/apresentacao](http://localhost:3000/apresentacao) para ver a página pública ou [http://localhost:3000/login](http://localhost:3000/login) para iniciar sessão.

## Produção

Defina `NEXT_PUBLIC_API_URL` com o endereço público da API antes de criar o build, pois esta variável é usada no browser.

```bash
npm run build
npm start
```

## Verificações

```bash
npx tsc --noEmit
npm run build
```

O projeto ainda não tem um executor de testes automatizados configurado.

## Administração

O painel está separado por responsabilidade: `/admin` apresenta os indicadores e atividade recente; `/admin/users` gere contas; `/admin/organizations` consulta organizações e respetivos detalhes; `/admin/business/plans`, `/admin/business/subscriptions` e `/admin/business/payments` tratam os respetivos recursos. `/admin/settings` resume integrações configuradas no servidor. Os segredos SMTP, MoMenu e R2 devem ser definidos no ambiente do backend e não são expostos nem alterados pelo browser.
