# Curso One Click Testing — BikeBoard E2E

[![E2E Tests - Robot Framework](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/robot-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Robot%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/robot-e2e.yml)
[![E2E Tests - Cypress](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/cypress-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Cypress%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/cypress-e2e.yml)
[![E2E Tests - Playwright](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/playwright-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Playwright%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/playwright-e2e.yml)
[![Robot Framework](https://img.shields.io/badge/Robot%20Framework-7.4.2-000000?style=for-the-badge&logo=robotframework&logoColor=white)](https://robotframework.org/)
[![Cypress](https://img.shields.io/badge/Cypress-15.4.0-17202C?style=for-the-badge&logo=cypress&logoColor=69D3A7)](https://www.cypress.io/)
[![Playwright](https://img.shields.io/badge/Playwright-1.55.1-2EAD33?style=for-the-badge)](https://playwright.dev/)
[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)

Repositório unificado (monorepo) com os projetos de testes automatizados E2E da aplicação **BikeBoard**, desenvolvidos durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Estrutura do Repositório

```text
curso-one-click-testing/
├── .github/
│   └── workflows/
│       ├── cypress-e2e.yml      # Workflow E2E do Cypress (GitHub Actions)
│       ├── playwright-e2e.yml   # Workflow E2E do Playwright (GitHub Actions)
│       └── robot-e2e.yml        # Workflow E2E do Robot Framework (GitHub Actions)
├── bikeboard-cypress/           # Suíte de testes E2E com Cypress
├── bikeboard-playwright/        # Suíte de testes E2E com Playwright
├── bikeboard-robot/             # Suíte de testes E2E com Robot Framework + Browser Library
├── .gitignore
└── README.md
```

## Projetos

| Projeto | Stack | Documentação |
| :--- | :--- | :--- |
| **BikeBoard Robot** | Robot Framework `7.4.2` + Browser Library `20.0.0` (Playwright) | [Ver README](bikeboard-robot/README.md) |
| **BikeBoard Cypress** | Cypress `15.4.0` | [Ver README](bikeboard-cypress/README.md) |
| **BikeBoard Playwright** | Playwright `1.55.1` (`@playwright/test`) | [Ver README](bikeboard-playwright/README.md) |

## Execução Rápida

### Robot Framework (`bikeboard-robot/`)

```bash
cd bikeboard-robot
npm install
pip install -r requirements.txt
rfbrowser init

# Terminal 1 (WebApp em http://localhost:3000)
npm start

# Terminal 2 (Testes E2E)
robot -d ./results robot/tests/
```

### Cypress (`bikeboard-cypress/`)

```bash
cd bikeboard-cypress
npm install

# Terminal 1 (WebApp em http://localhost:3000)
npm start

# Terminal 2 (Testes E2E locais ou direto contra homologação)
npm run test:chrome
# ou sem precisar do Terminal 1:
npm run test:homolog:chrome
```

### Playwright (`bikeboard-playwright/`)

```bash
cd bikeboard-playwright
npm install
npx playwright install

# Sobe o WebApp automaticamente via webServer e executa os testes E2E
npx playwright test
```

## CI/CD (GitHub Actions)

Os workflows ficam centralizados na raiz em [`.github/workflows/`](.github/workflows/):

- **[`robot-e2e.yml`](.github/workflows/robot-e2e.yml)**: executa a suíte do Robot Framework (`bikeboard-robot/`) via `workflow_dispatch`, com seleção de `browser` (`chromium`, `firefox`, `webkit`) e `base_url` (pulando a subida do WebApp local em homologação) e upload de relatórios com screenshots embutidos.
- **[`cypress-e2e.yml`](.github/workflows/cypress-e2e.yml)**: executa a suíte do Cypress (`bikeboard-cypress/`) via `workflow_dispatch` com `cypress-io/github-action@v7`, dropdown de `browser` (`chrome`, `firefox`, `edge`, `electron`), `base_url` (subindo o WebApp local apenas quando `http://localhost`) e upload de artefatos de screenshots e vídeos renomeados.
- **[`playwright-e2e.yml`](.github/workflows/playwright-e2e.yml)**: executa a suíte do Playwright (`bikeboard-playwright/`) via `workflow_dispatch`, instala dependências e navegadores (`--with-deps`), sobe o WebApp automaticamente pelo `webServer` e publica o artefato `playwright-report` (retenção de 30 dias).

## Curso de Referência

Este repositório foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.
