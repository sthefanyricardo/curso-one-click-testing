# BikeBoard - Testes E2E com Robot Framework

[![E2E Tests - Robot Framework](https://img.shields.io/github/actions/workflow/status/sthefanyricardo/curso-one-click-testing/robot-e2e.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Robot%20E2E)](https://github.com/sthefanyricardo/curso-one-click-testing/actions/workflows/robot-e2e.yml)
[![GitHub Pages - Relatórios](https://img.shields.io/badge/GitHub%20Pages-Relat%C3%B3rios%20E2E-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://sthefanyricardo.github.io/curso-one-click-testing/)
[![Curso One Click Testing](https://img.shields.io/badge/Udemy-One%20Click%20Testing-A435F0?style=for-the-badge&logo=udemy&logoColor=white)](https://www.udemy.com/course/one-click-testing/)

Suíte de testes automatizados ponta a ponta (E2E) para o **BikeBoard** (plataforma de classificados para compra e venda de bicicletas), utilizando **Robot Framework** e **Browser Library (Playwright)**, com suporte a mock de requisições via `jsextension` e execução automatizada via **GitHub Actions**.

> [!NOTE]
> Projeto desenvolvido durante o curso **[One Click Testing](https://www.udemy.com/course/one-click-testing/)** (Udemy), ministrado por **Fernando Papito**.

## Tecnologias

- [Robot Framework](https://robotframework.org/) `7.4.2`
- [Robot Framework Browser Library](https://robotframework-browser.org/) `20.0.0` (Playwright)
- **Node.js** `22+` (para servir a aplicação web e executar o backend do Playwright)
- **Python** `3.13+`
- **GitHub Actions** (CI/CD)

## Estrutura do Projeto

```text
bikeboard-robot/
├── robot/
│   ├── resources/
│   │   ├── actions/
│   │   │   └── ads.resource       # Keywords de interação com o formulário de anúncios
│   │   ├── mocks/
│   │   │   └── ads.js             # Extensão JS (jsextension) para mockar POST **/anuncios
│   │   ├── base.resource          # Variáveis globais e keywords de Setup/Teardown
│   │   └── browser.resource       # Import centralizado da Browser Library com jsextension
│   └── tests/
│       └── ads.robot              # Suíte de testes de cadastro e validação de anúncios
├── src/                           # Build estático da aplicação web BikeBoard
├── .gitignore
├── package.json                   # Script para iniciar a aplicação web (`serve -s src`)
└── requirements.txt               # Dependências Python dos testes
```

> Os workflows de CI/CD deste projeto ficam centralizados na raiz do repositório em [`../.github/workflows/robot-e2e.yml`](../.github/workflows/robot-e2e.yml) e [`../.github/workflows/robot-e2e-multi-browser.yml`](../.github/workflows/robot-e2e-multi-browser.yml).

## Pré-requisitos

- **Python 3.13+** e `pip`
- **Node.js 22+** e `npm`

## Instalação

Execute os comandos abaixo a partir da pasta `bikeboard-robot/`:

1. **Instale as dependências da aplicação web:**

   ```bash
   npm install
   ```

2. **(Recomendado) Crie e ative um ambiente virtual Python:**

   ```bash
   # Windows (PowerShell)
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1

   # Linux / macOS
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. **Instale as dependências Python dos testes:**

   ```bash
   pip install -r requirements.txt
   ```

4. **Inicialize a Browser Library (dependências Node e navegadores do Playwright):**

   ```bash
   rfbrowser init
   ```

   > Se quiser baixar apenas um navegador específico (ex.: Chromium), execute `rfbrowser init chromium`.

## Como Executar

### 1. Iniciar a aplicação web

Em um terminal, suba o servidor local do BikeBoard (disponível em `http://localhost:3000`):

```bash
npm start
```

### 2. Rodar os testes E2E

Em outro terminal, execute a suíte do Robot Framework:

```bash
robot -d ./results robot/tests/
```

### Opções úteis de execução

- **Escolher o navegador** (`chromium`, `firefox` ou `webkit` — padrão: `chromium`):

  ```bash
  robot -d ./results -v BROWSER:firefox robot/tests/
  ```

- **Alterar a URL base** (padrão: `http://localhost:3000`):

  ```bash
  robot -d ./results -v BASE_URL:http://localhost:3000 robot/tests/
  ```

- **Filtrar testes por tag** (`smoke`, `success`, `validation`):

  ```bash
  robot -d ./results -i smoke robot/tests/
  robot -d ./results -i validation robot/tests/
  ```

- **Validar sintaxe e keywords sem abrir o navegador (`--dryrun`):**

  ```bash
  robot --dryrun robot/tests/ads.robot
  ```

## Cenários de Teste (`robot/tests/ads.robot`)

| Cenário | Tags | Descrição |
| :--- | :--- | :--- |
| Deve cadastrar um anúncio com sucesso | `success`, `smoke` | Intercepta `POST **/anuncios` via `Ad Creation Mock` (`ads.js`), preenche o formulário e valida a confirmação de envio. |
| Deve exibir erros para todos os campos obrigatórios não preenchidos | `validation` | Submete o formulário vazio e valida todas as mensagens de obrigatoriedade. |
| Deve exibir erro quando o WhatsApp tem formato inválido | `validation`, `temp` | Valida erro de formato para número de WhatsApp inválido. |
| Deve exibir erro quando o WhatsApp tem menos de 10 dígitos | `validation` | Valida erro de tamanho mínimo do campo WhatsApp. |
| Deve exibir erro quando a descrição tem menos de 30 caracteres | `validation` | Valida erro de tamanho mínimo na descrição detalhada. |
| Deve mostrar erro quando o preço é menor que R$ 100 | `validation` | Valida erro de preço mínimo permitido. |

## Relatórios

Após a execução, os relatórios são gerados na pasta `results/`:

- `results/report.html` — resumo geral da execução
- `results/log.html` — log detalhado passo a passo com screenshots embutidos em Base64 (`EMBED`) no teardown e em caso de falha
- `results/output.xml` — saída estruturada em XML
- **Online no GitHub Pages:** acesse os relatórios publicados em **[Portal de Relatórios BikeBoard E2E](https://sthefanyricardo.github.io/curso-one-click-testing/)** (`robot/<browser>/report.html` e `log.html`).

## CI/CD (GitHub Actions)

Este projeto possui dois workflows em **`workflow_dispatch`** na aba **Actions** do GitHub:

1. **[`../.github/workflows/robot-e2e.yml`](../.github/workflows/robot-e2e.yml)** (*E2E Tests - Robot Framework*):
   - Inputs: dropdown **`browser`** (`chromium`, `firefox` ou `webkit`) e **`base_url`** (padrão `http://localhost:3000`).
   - Instala as dependências em `ubuntu-24.04` (`working-directory: bikeboard-robot`), inicializa o navegador escolhido com `rfbrowser init --with-deps`, sobe o BikeBoard localmente (etapa ignorada quando `base_url` aponta para homologação), executa os testes salvando a saída em `results/logs/`, publica o artefato `robot-tests-results-<browser>` e atualiza `robot/<browser>/` na branch `gh-pages`.
2. **[`../.github/workflows/robot-e2e-multi-browser.yml`](../.github/workflows/robot-e2e-multi-browser.yml)** (*E2E Multi-Browser Tests - Robot Framework*):
   - Input: **`base_url`** (padrão `http://localhost:3000`, subindo o WebApp local apenas quando `http://localhost`).
   - Roda `chromium`, `firefox` e `webkit` em paralelo via `strategy.matrix` (`fail-fast: false`), e um job final (`publish-pages`) consolida e publica os 3 relatórios juntos em `robot/` na branch `gh-pages`.

## Curso de Referência

Este projeto foi construído com base nos conteúdos e práticas do curso **[One Click Testing na Udemy](https://www.udemy.com/course/one-click-testing/)**, focado em automação de testes contínuos e execução em nuvem com GitHub Actions.
