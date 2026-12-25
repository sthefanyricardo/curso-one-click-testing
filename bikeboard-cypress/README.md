# BikeBoard - Testes E2E com Cypress

[![E2E Tests - Cypress](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/cypress-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Cypress%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/cypress-e2e.yml)
[![GitHub Pages - Relatórios](https://img.shields.io/badge/GitHub%20Pages-Relat%C3%B3rios%20E2E-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://sthefanyricardo.github.io/curso-one-click-testing/)
[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)

Suíte de testes automatizados ponta a ponta (E2E) para o **BikeBoard** (plataforma de classificados para compra e venda de bicicletas), utilizando **Cypress**, comandos customizados (App Actions), massa de dados em fixtures, mock de requisições HTTP via `cy.intercept`, captura padronizada de evidências (screenshots e vídeos) e execução automatizada via **GitHub Actions**.

> [!NOTE]
> Projeto desenvolvido durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Tecnologias

- [Cypress](https://www.cypress.io/) `15.4.0`
- **Node.js** `22+` e `npm`
- **serve** `14.2.5` (para servir o build estático da aplicação web)
- **cross-env** `^10.1.0` (variáveis de ambiente multiplataforma nos scripts npm)
- **cypress-mochawesome-reporter** (relatório HTML autocontido com gráficos, screenshots e vídeo)
- **GitHub Actions** (CI/CD com `cypress-io/github-action@v7` + GitHub Pages)

## Estrutura do Projeto

```text
bikeboard-cypress/
├── cypress/
│   ├── e2e/
│   │   └── ads.cy.js              # Suíte de testes de cadastro e validação de anúncios
│   ├── fixtures/
│   │   └── bike.js                # Massa de dados (fixture `myBike`) utilizada nos testes
│   └── support/
│       ├── actions/
│       │   └── ads.actions.js     # Comandos customizados de interação com o formulário
│       ├── mocks/
│       │   └── ads.mocks.js       # Mock de `POST **/anuncios` via `cy.intercept`
│       ├── commands.js            # Import das actions e comandos auxiliares globais
│       └── e2e.js                 # Setup de suporte + screenshot automático de cenários aprovados
├── src/                           # Build estático da aplicação web BikeBoard
├── .gitignore
├── cypress.config.js              # Configuração E2E (`BASE_URL`, `1920x1080`, vídeos e hook `after:run`)
├── package-lock.json
└── package.json                   # Scripts (`start`, `test:*` por ambiente/navegador) e dependências
```

> Os workflows de CI/CD deste projeto ficam centralizados na raiz do repositório em [`../.github/workflows/cypress-e2e.yml`](../.github/workflows/cypress-e2e.yml) e [`../.github/workflows/cypress-e2e-multi-browser.yml`](../.github/workflows/cypress-e2e-multi-browser.yml).

## Pré-requisitos

- **Node.js 22+** e `npm`

## Instalação

Execute os comandos abaixo a partir da pasta `bikeboard-cypress/`:

```bash
npm install
```

> Se o npm pausar o script de `postinstall` do Cypress por política de `allow-scripts`, execute `npx cypress install` (ou `npm approve-scripts cypress`).

## Como Executar

### 1. Iniciar a aplicação web (apenas para testes locais)

Em um terminal, suba o servidor local do BikeBoard (disponível em `http://localhost:3000`):

```bash
npm start
```

### 2. Rodar os testes E2E

Em outro terminal, execute um dos scripts do `package.json`:

| Comando | Ambiente (`BASE_URL`) | Navegador |
| :--- | :--- | :--- |
| `npm test` | `BASE_URL` ou `http://localhost:3000` | Electron (padrão) |
| `npm run test:chrome` | `BASE_URL` ou `http://localhost:3000` | Chrome |
| `npm run test:firefox` | `BASE_URL` ou `http://localhost:3000` | Firefox |
| `npm run test:edge` | `BASE_URL` ou `http://localhost:3000` | Edge |
| `npm run test:homolog:chrome` | `https://bikeboard-homolog.vercel.app` | Chrome |
| `npm run test:homolog:firefox` | `https://bikeboard-homolog.vercel.app` | Firefox |
| `npm run test:homolog:edge` | `https://bikeboard-homolog.vercel.app` | Edge |
| `npm run test:homolog:electron` | `https://bikeboard-homolog.vercel.app` | Electron |

*(Os scripts `test:homolog:*` não precisam do `npm start` rodando localmente.)*

### Opções úteis de execução

- **Abrir o Cypress Test Runner (modo interativo):**

  ```bash
  npx cypress open
  ```

- **Executar com navegador visível (`--headed`):**

  ```bash
  npx cypress run --browser chrome --headed
  ```

- **Executar contra outra URL via `BASE_URL`:**

  ```bash
  npx cross-env BASE_URL=https://bikeboard-homolog.vercel.app npm run test:chrome
  ```

- **Executar um arquivo de teste específico:**

  ```bash
  npx cypress run --spec cypress/e2e/ads.cy.js
  ```

## Cenários de Teste (`cypress/e2e/ads.cy.js`)

| Cenário | Descrição |
| :--- | :--- |
| deve cadastrar um anúncio com sucesso | Intercepta `POST **/anuncios` via `cy.setupAdCreationMock`, preenche e submete o formulário e valida a rota `/sucesso` e as mensagens de confirmação. |
| deve exibir erros para todos os campos obrigatórios não preenchidos | Submete o formulário vazio e valida todas as mensagens de obrigatoriedade esperadas. |
| deve exibir erro quando o WhatsApp tem formato inválido | Preenche o WhatsApp com formato inválido (`1111`) e valida a mensagem de erro. |
| deve exibir erro quando o WhatsApp tem menos de 10 dígitos | Preenche o WhatsApp com 9 dígitos (`119999999`) e valida o erro de tamanho mínimo. |
| deve exibir erro quando a descrição tem menos de 30 caracteres | Preenche uma descrição curta e valida a mensagem de tamanho mínimo. |
| deve mostrar erro quando o preço é menor que o R$ 100 | Preenche o preço com `99` e valida o alerta do campo via `cy.alertMessage`. |

## Comandos Customizados e Mocks

- **Actions (`cypress/support/actions/ads.actions.js`)**: `cy.gotoHomePage()`, `cy.clickAdvertiseLink()`, `cy.fillAdForm(bikeData)`, `cy.submitAdForm()` e `cy.alertMessage(label, message)`.
- **Auxiliares (`cypress/support/commands.js`)**: `cy.waitForPageLoad()` e `cy.shouldBeVisibleWithText(selector, text)`.
- **Mocks (`cypress/support/mocks/ads.mocks.js`)**: `cy.setupAdCreationMock(bikeData)` intercepta `POST **/anuncios` com status `201` (alias `@createAd`), controlado pela constante `ENABLE_MOCKS = true`.

## Evidências

Durante execuções em modo headless (`cypress run`), o projeto gera evidências padronizadas (todas ignoradas no `.gitignore`):

- **Screenshots (`cypress/screenshots/`):**
  - Cenários aprovados são capturados no `afterEach` em `cypress/support/e2e.js` com `capture: 'runner'` no formato `<suíte> -- <cenário> (passed).png`.
  - Cenários com falha são capturados automaticamente pelo Cypress (`screenshotOnRunFailure: true`) como `<suíte> -- <cenário> (failed).png`, sem duplicação.
- **Relatório HTML (`cypress/reports/html/index.html`):**
  - Gerado automaticamente via `cypress-mochawesome-reporter` (integrado aos hooks `before:run` e `after:run` no `cypress.config.js`) com gráficos, screenshots embutidos e vídeo.
  - Publicado online no **[Portal de Relatórios BikeBoard E2E](https://sthefanyricardo.github.io/curso-one-click-testing/)** em `cypress/<browser>/`.
- **Vídeos (`cypress/videos/`):**
  - Gravação habilitada (`video: true`, resolução `1920x1080`), com renomeação automática no hook `after:run` do `cypress.config.js` usando a data no fuso de Brasília (`America/Sao_Paulo`):
    `ads - <browser> - <YYYY-MM-DD> (<passed|failed>).mp4` (arquivos `.mp4` vazios de `0 bytes` são removidos automaticamente).

## CI/CD (GitHub Actions)

Este projeto possui dois workflows em **`workflow_dispatch`** na aba **Actions** do GitHub:

1. **[`../.github/workflows/cypress-e2e.yml`](../.github/workflows/cypress-e2e.yml)** (*E2E Tests - Cypress*):
   - Inputs: **`base_url`** (padrão `http://localhost:3000`; ex.: `https://bikeboard-homolog.vercel.app`) e dropdown **`browser`** (`chrome`, `firefox`, `edge` ou `electron`).
   - Roda em `ubuntu-24.04` com `cypress-io/github-action@v7` (`working-directory: bikeboard-cypress`), sobe o WebApp local (`npm start` + `wait-on`) apenas quando `base_url` começa com `http://localhost`, publica os artefatos (`cypress-screenshots-<browser>`, `cypress-videos-<browser>` e `cypress-report-<browser>`) e atualiza `cypress/<browser>/` na branch `gh-pages`.
2. **[`../.github/workflows/cypress-e2e-multi-browser.yml`](../.github/workflows/cypress-e2e-multi-browser.yml)** (*E2E Multi-Browser Tests - Cypress*):
   - Input: **`base_url`** (padrão `http://localhost:3000`).
   - Roda `chrome`, `firefox`, `edge` e `electron` em paralelo via `strategy.matrix` (`fail-fast: false`), e um job final (`publish-pages`) consolida os 4 relatórios HTML (`cypress-report-*`) e publica tudo em `cypress/` na branch `gh-pages`.

## Curso de Referência

Este projeto foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.
