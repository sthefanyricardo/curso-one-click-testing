# Curso One Click Testing — BikeBoard E2E

[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)

Repositório unificado (monorepo) com os projetos de testes automatizados E2E da aplicação **BikeBoard**, desenvolvidos durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Estrutura do Repositório

```text
curso-one-click-testing/
├── .github/
│   └── workflows/
│       └── robot-e2e.yml        # Workflow E2E do Robot Framework (GitHub Actions)
├── bikeboard-cypress/           # Suíte de testes E2E com Cypress
├── bikeboard-robot/             # Suíte de testes E2E com Robot Framework + Browser Library
├── .gitignore
└── README.md
```

## Projetos

| Projeto | Stack | Documentação |
| :--- | :--- | :--- |
| **BikeBoard Robot** | Robot Framework `7.4.2` + Browser Library `20.0.0` (Playwright) | [`bikeboard-robot/README.md`](bikeboard-robot/README.md) |
| **BikeBoard Cypress** | Cypress `15.4.0` | [`bikeboard-cypress/README.md`](bikeboard-cypress/README.md) |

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

# Terminal 2 (Testes E2E)
npm test
```

## CI/CD (GitHub Actions)

Os workflows ficam centralizados na raiz em [`.github/workflows/`](.github/workflows/):

- **[`robot-e2e.yml`](.github/workflows/robot-e2e.yml)**: executa a suíte do Robot Framework (`bikeboard-robot/`) via `workflow_dispatch`, com seleção de `browser` (`chromium`, `firefox`, `webkit`) e `base_url` (pulando a subida do WebApp local em homologação) e upload de relatórios com screenshots embutidos.

## Curso de Referência

Este repositório foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.
