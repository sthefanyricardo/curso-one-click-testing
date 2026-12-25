# BikeBoard - Testes E2E com Playwright

[![E2E Tests - Playwright](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/playwright-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Playwright%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/playwright-e2e.yml)
[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)

Suíte de testes automatizados ponta a ponta (E2E) para o **BikeBoard** (plataforma de classificados para compra e venda de bicicletas), utilizando **Playwright**, App Actions (`bikeActions`), massa de dados em fixtures, mocks de requisições HTTP via `page.route`, servidor local gerenciado automaticamente pelo `webServer` e execução automatizada via **GitHub Actions**.

> [!NOTE]
> Projeto desenvolvido durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Tecnologias

- [Playwright](https://playwright.dev/) (`@playwright/test` `^1.55.1`)
- **Node.js** `22+` e `npm`
- **serve** `^14.2.5` (para servir o build estático da aplicação web)
- **GitHub Actions** (CI/CD)

## Estrutura do Projeto

```text
bikeboard-playwright/
├── playwright/
│   ├── e2e/
│   │   └── ads.spec.js            # Suíte de testes de cadastro e validação de anúncios
│   └── support/
│       ├── actions/
│       │   └── ads.actions.js     # Ações reutilizáveis (`bikeActions`) de interação com a página
│       ├── fixtures/
│       │   └── bike.js            # Massa de dados (`myBike`) utilizada nos testes
│       └── mocks/
│           └── ads.mocks.js       # Mocks de `POST **/anuncios` via `page.route`
├── src/                           # Build estático da aplicação web BikeBoard
├── .gitignore
├── package-lock.json
├── package.json                   # Script `start` e dependências
└── playwright.config.js           # Configuração E2E (`baseURL`, `webServer`, projetos e reporter HTML)
```

> O workflow de CI/CD deste projeto fica centralizado na raiz do repositório em [`../.github/workflows/playwright-e2e.yml`](../.github/workflows/playwright-e2e.yml).

## Pré-requisitos

- **Node.js 22+** e `npm`

## Instalação

Execute os comandos abaixo a partir da pasta `bikeboard-playwright/`:

1. **Instale as dependências do projeto:**

   ```bash
   npm install
   ```

2. **Baixe os navegadores do Playwright:**

   ```bash
   npx playwright install
   ```

   > Se quiser baixar apenas um navegador específico (ex.: Chromium), execute `npx playwright install chromium`.

## Como Executar

### Rodar os testes E2E

O [playwright.config.js](playwright.config.js) já possui o bloco `webServer` configurado (`npm run start` em `http://localhost:3000`), portanto o próprio Playwright sobe e encerra a aplicação automaticamente durante a execução:

```bash
npx playwright test
```

### Opções úteis de execução

- **Abrir o UI Mode (modo interativo com timeline e inspetor):**

  ```bash
  npx playwright test --ui
  ```

- **Executar com navegador visível (`--headed`):**

  ```bash
  npx playwright test --headed
  ```

- **Executar em um projeto/navegador específico:**

  ```bash
  npx playwright test --project=chromium
  ```

- **Executar um arquivo de teste específico:**

  ```bash
  npx playwright test playwright/e2e/ads.spec.js
  ```

- **Abrir o relatório HTML da última execução:**

  ```bash
  npx playwright show-report
  ```

- **Iniciar apenas a aplicação web manualmente** (disponível em `http://localhost:3000`):

  ```bash
  npm start
  ```

## Cenários de Teste (`playwright/e2e/ads.spec.js`)

| Cenário | Mock utilizado | Descrição |
| :--- | :--- | :--- |
| deve cadastrar um anúncio com sucesso | `setupAdCreationMock` (`201`) | Intercepta `POST **/anuncios`, preenche e submete o formulário e valida a rota `/sucesso` e as mensagens de confirmação. |
| deve exibir erros para todos os campos obrigatórios não preenchidos | `setupValidationErrorMock` (`400`) | Submete o formulário vazio e valida todas as mensagens de obrigatoriedade esperadas. |
| deve exibir erro quando o WhatsApp tem formato inválido | `setupWhatsAppInvalidFormatMock` (`400`) | Preenche o WhatsApp com formato inválido (`1111`) e valida a mensagem de erro. |
| deve exibir erro quando o WhatsApp tem menos de 10 dígitos | `setupWhatsAppInvalidLengthMock` (`400`) | Preenche o WhatsApp com 9 dígitos (`119999999`) e valida o erro de tamanho mínimo. |
| deve exibir erro quando a descrição tem menos de 30 caracteres | `setupDescriptionTooShortMock` (`400`) | Preenche uma descrição curta e valida a mensagem de tamanho mínimo. |
| deve mostrar erro quando o preço é menor que o R$ 100 | `setupPriceTooLowMock` (`400`) | Preenche o preço com `99` e valida o alerta do campo via `actions.alertMessage`. |

## Actions e Mocks

- **Actions (`playwright/support/actions/ads.actions.js`)**: fábrica `bikeActions(page)` com `gotoHomePage()`, `clickAdvertiseLink()`, `fillAdForm(bikeData)`, `submitAdForm()`, `verifyAdCreated()` e `alertMessage(label, message)`.
- **Mocks (`playwright/support/mocks/ads.mocks.js`)**: interceptam `POST **/anuncios` via `page.route` + `route.fulfill` (deixando demais métodos seguirem com `route.continue`), controlados pela constante `ENABLE_MOCKS = true`.

## Relatórios e Evidências

- **Relatório HTML (`playwright-report/`):** gerado automaticamente pelo `reporter: 'html'` e visualizado com `npx playwright show-report`.
- **Resultados e Traces (`test-results/`):** `trace: 'on-first-retry'` coleta traces em retentativas no CI (`retries: 2` quando `process.env.CI` está ativo). Ambos os diretórios são ignorados no `.gitignore`.

## CI/CD (GitHub Actions)

O workflow [`../.github/workflows/playwright-e2e.yml`](../.github/workflows/playwright-e2e.yml) permite execução manual via **`workflow_dispatch`** na aba **Actions** do GitHub:

1. Acesse **Actions → E2E Tests - Playwright → Run workflow**.
2. O pipeline roda em `ubuntu-latest` (com `working-directory: bikeboard-playwright` e cache do npm via `bikeboard-playwright/package-lock.json`), instala as dependências e navegadores do Playwright com `npx playwright install --with-deps`, executa `npx playwright test` (subindo o WebApp automaticamente via `webServer`) e publica o relatório HTML como artefato (`playwright-report`, com retenção de 30 dias).

## Curso de Referência

Este projeto foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.
