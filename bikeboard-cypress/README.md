# BikeBoard - Testes E2E com Cypress

[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)

Suíte de testes automatizados ponta a ponta (E2E) para o **BikeBoard** (plataforma de classificados para compra e venda de bicicletas), utilizando **Cypress**, comandos customizados (App Actions), massa de dados em fixtures e mock de requisições HTTP via `cy.intercept`.

> [!NOTE]
> Projeto desenvolvido durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Tecnologias

- [Cypress](https://www.cypress.io/) `15.4.0`
- **Node.js** `22+` e `npm`
- **serve** `14.2.5` (para servir o build estático da aplicação web)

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
│       └── e2e.js                 # Arquivo de suporte carregado antes dos testes
├── src/                           # Build estático da aplicação web BikeBoard
├── .gitignore
├── cypress.config.js              # Configuração E2E (`baseUrl: http://localhost:3000`)
└── package.json                   # Scripts (`start`, `test`) e dependências
```

## Pré-requisitos

- **Node.js 22+** e `npm`

## Instalação

Execute os comandos abaixo a partir da pasta `bikeboard-cypress/`:

```bash
npm install
```

## Como Executar

### 1. Iniciar a aplicação web

Em um terminal, suba o servidor local do BikeBoard (disponível em `http://localhost:3000`):

```bash
npm start
```

### 2. Rodar os testes E2E

Em outro terminal, execute a suíte do Cypress em modo headless:

```bash
npm test
```

### Opções úteis de execução

- **Abrir o Cypress Test Runner (modo interativo):**

  ```bash
  npx cypress open
  ```

- **Escolher o navegador** (ex.: `chrome`, `edge`, `firefox` ou `electron`):

  ```bash
  npx cypress run --browser chrome
  ```

- **Executar com navegador visível (`--headed`):**

  ```bash
  npx cypress run --headed
  ```

- **Alterar a URL base** (padrão definido em `cypress.config.js`: `http://localhost:3000`):

  ```bash
  npx cypress run --config baseUrl=http://localhost:3000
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

Em caso de falhas na execução via `cypress run`, as capturas de tela são salvas automaticamente em `cypress/screenshots/` (diretório ignorado no `.gitignore`, assim como `cypress/videos/` e `cypress/downloads/`).

## Curso de Referência

Este projeto foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.
