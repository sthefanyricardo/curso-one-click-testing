# Curso One Click Testing — BikeBoard E2E

[![E2E Tests - Robot Framework](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/robot-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Robot%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/robot-e2e.yml)
[![E2E Tests - Cypress](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/cypress-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Cypress%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/cypress-e2e.yml)
[![E2E Tests - Playwright](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/playwright-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Playwright%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/playwright-e2e.yml)
[![GitHub Pages - Relatórios](https://img.shields.io/badge/GitHub%20Pages-Relat%C3%B3rios%20E2E-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://sthefanyricardo.github.io/curso-one-click-testing/)
[![Robot Framework](https://img.shields.io/badge/Robot%20Framework-7.4.2-000000?style=for-the-badge&logo=robotframework&logoColor=white)](https://robotframework.org/)
[![Cypress](https://img.shields.io/badge/Cypress-15.4.0-17202C?style=for-the-badge&logo=cypress&logoColor=69D3A7)](https://www.cypress.io/)
[![Playwright](https://img.shields.io/badge/Playwright-1.55.1-2EAD33?style=for-the-badge)](https://playwright.dev/)
[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)
[![Certificado Udemy](https://img.shields.io/badge/Certificado-Conclu%C3%ADdo-2EA043?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/certificate/UC-49f29088-261d-4bbf-8ced-5df71c86b22f/)

Repositório unificado (monorepo) com os projetos de testes automatizados E2E da aplicação **BikeBoard**, desenvolvidos durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Estrutura do Repositório

```text
curso-one-click-testing/
├── .github/
│   └── workflows/
│       ├── cypress-e2e-multi-browser.yml     # Workflow Multi-Browser (matrix) do Cypress
│       ├── cypress-e2e.yml                   # Workflow E2E do Cypress (por navegador)
│       ├── pages-portal.yml                  # Deploy do portal estático no GitHub Pages
│       ├── playwright-e2e-multi-browser.yml  # Workflow Multi-Browser (matrix) do Playwright
│       ├── playwright-e2e.yml                # Workflow E2E do Playwright (por navegador)
│       ├── robot-e2e-multi-browser.yml       # Workflow Multi-Browser (matrix) do Robot Framework
│       └── robot-e2e.yml                     # Workflow E2E do Robot Framework (por navegador)
├── bikeboard-cypress/                        # Suíte de testes E2E com Cypress
├── bikeboard-playwright/                     # Suíte de testes E2E com Playwright
├── bikeboard-robot/                          # Suíte de testes E2E com Robot Framework + Browser Library
├── docs/
│   └── certificado-one-click-testing.jpg     # Certificado de conclusão do curso (Udemy)
├── pages/                                    # Portal unificado de relatórios (GitHub Pages)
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

## Portal de Relatórios (GitHub Pages)

Todos os relatórios HTML gerados pelas pipelines ficam publicados online na branch `gh-pages` (separados por framework e navegador, sem sobrescrever uns aos outros):

👉 **[Acessar Portal de Relatórios BikeBoard E2E](https://sthefanyricardo.github.io/curso-one-click-testing/)**

- **Playwright:** `/playwright/<chromium|firefox|webkit>/`
- **Cypress (Mochawesome):** `/cypress/<chrome|firefox|edge|electron>/`
- **Robot Framework:** `/robot/<chromium|firefox|webkit>/report.html` e `log.html`

## CI/CD (GitHub Actions)

Os workflows ficam centralizados na raiz em [`.github/workflows/`](.github/workflows/):

- **[`robot-e2e.yml`](.github/workflows/robot-e2e.yml)**: executa a suíte do Robot Framework (`bikeboard-robot/`) via `workflow_dispatch`, com dropdown de `browser` (`chromium`, `firefox`, `webkit`), `base_url` (pulando o WebApp local em homologação), upload de artefatos e publicação em `gh-pages` (`robot/<browser>/`).
- **[`robot-e2e-multi-browser.yml`](.github/workflows/robot-e2e-multi-browser.yml)**: executa o Robot Framework em `chromium`, `firefox` e `webkit` em paralelo via `strategy.matrix` (`fail-fast: false`), e um job final (`publish-pages`) consolida e publica os 3 relatórios em `gh-pages` (`robot/`).
- **[`cypress-e2e.yml`](.github/workflows/cypress-e2e.yml)**: executa a suíte do Cypress (`bikeboard-cypress/`) via `workflow_dispatch` com `cypress-io/github-action@v7`, dropdown de `browser` (`chrome`, `firefox`, `edge`, `electron`), `base_url` condicional, upload de screenshots/vídeos/relatório HTML (`cypress-mochawesome-reporter`) e publicação em `gh-pages` (`cypress/<browser>/`).
- **[`cypress-e2e-multi-browser.yml`](.github/workflows/cypress-e2e-multi-browser.yml)**: executa o Cypress em `chrome`, `firefox`, `edge` e `electron` em paralelo via `strategy.matrix` (`fail-fast: false`), e um job final (`publish-pages`) consolida e publica os 4 relatórios em `gh-pages` (`cypress/`).
- **[`playwright-e2e.yml`](.github/workflows/playwright-e2e.yml)**: executa a suíte do Playwright (`bikeboard-playwright/`) via `workflow_dispatch` com `base_url` e dropdown de `browser` (`chromium`, `firefox`, `webkit`), upload do artefato `playwright-report-<browser>` e publicação em `gh-pages` (`playwright/<browser>/`).
- **[`playwright-e2e-multi-browser.yml`](.github/workflows/playwright-e2e-multi-browser.yml)**: executa o Playwright em `chromium`, `firefox` e `webkit` em paralelo via `strategy.matrix` (`fail-fast: false`), e um job final (`publish-pages`) consolida e publica os 3 relatórios juntos em `gh-pages` (`playwright/`).
- **[`pages-portal.yml`](.github/workflows/pages-portal.yml)**: publica o portal [`pages/index.html`](pages/index.html) na raiz da branch `gh-pages` preservando as subpastas de relatórios (`keep_files: true`).

## Curso e Certificado

Este repositório foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, ministrado por **Fernando Papito**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.

- **Certificado oficial:** [ude.my/UC-49f29088-261d-4bbf-8ced-5df71c86b22f](https://www.udemy.com/certificate/UC-49f29088-261d-4bbf-8ced-5df71c86b22f/)

<p align="center">
  <a href="https://www.udemy.com/certificate/UC-49f29088-261d-4bbf-8ced-5df71c86b22f/" target="_blank">
    <img src="docs/certificado-one-click-testing.jpg" alt="Certificado de Conclusão - One Click Testing (Udemy)" width="720" />
  </a>
</p>
