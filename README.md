# Playwright EstoqueLab

Este é um projeto de automação E2E que estou desenvolvendo para praticar testes de ponta a ponta com **Playwright** e **TypeScript**.

## Objetivo

Quero validar os principais comportamentos do EstoqueLab por meio de testes que sejam fáceis de entender e manter. A automação está sendo construída aos poucos, começando pelos fluxos de login e cadastro e avançando para produtos.

Aplicação usada nos testes: [EstoqueLab](https://estoquelab.netlify.app/)

## O que está coberto

Os 16 cenários atuais verificam:

- **Login (9 cenários):** exibição da tela e de seus campos; login válido; opção “Mantenha-me conectado”; rejeição de credenciais inválidas, senha incorreta ou usuário inexistente; e validação dos campos obrigatórios quando ambos ou apenas um deles fica vazio.
- **Cadastro de usuário (6 cenários):** criação de uma conta, login com a conta recém-criada, validação dos campos obrigatórios e rejeição de um nome de usuário já cadastrado.
- **Cadastro de produto (1 cenário):** criação de um produto físico ativo, incluindo nome, SKU, categoria, preço, estoque, estoque mínimo e validade.

Os cenários negativos estão concentrados em login e cadastro. Para produtos, por enquanto, automatizei apenas o caminho de sucesso.

## Como rodar localmente

Você precisa do **Node.js**, do **npm** e do **Git**. Para rodar os testes, também precisa instalar o Chromium pelo Playwright.

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/mendesvitoor/playwright-estoquelab.git
cd playwright-estoquelab
```

Instale as dependências nas versões registradas no projeto e o navegador:

```bash
npm ci
npx playwright install chromium
```

Execute todos os cenários:

```bash
npm test
```

Para rodar somente os testes de login:

```bash
npx playwright test tests/pages/login/login.spec.ts
```

Também é possível abrir o navegador durante a execução, usar a interface do Playwright ou iniciar o modo de depuração:

```bash
npm run test:headed
npm run test:ui
npm run test:debug
```

O relatório HTML da última execução pode ser aberto com:

```bash
npm run test:report
```

O endereço padrão está no arquivo `.env.example`. Para usar outra URL, defina `BASE_URL` no arquivo `.env` ou no ambiente do terminal. PowerShell:

```powershell
$env:BASE_URL = "https://seu-ambiente.example"
npm test
```

Bash:

```bash
BASE_URL=https://seu-ambiente.example npm test
```

O teste de cadastro de produto precisa de uma conta autenticada. Copie `.env.example` para `.env` e preencha `E2E_USERNAME` e `E2E_PASSWORD` com as credenciais dessa conta. Os testes de login usam a conta pública de demonstração `admin / 123456`; não coloque credenciais reais ou privadas nos arquivos do projeto.

## Organização

- `tests/pages/login/login.spec.ts`: cenários automatizados de login.
- `tests/pages/cadastro/cadastro.spec.ts`: cenários automatizados de cadastro de usuário.
- `tests/pages/produto/produto.spec.ts`: cenário automatizado de cadastro de produto.
- `tests/e2e/`: classes que agrupam seletores e ações de cada página.
- `tests/fixtures/authenticated.fixture.ts`: fixture de autenticação usada pelo cenário de produto.
- `playwright.config.ts`: configuração de execução, Chromium e relatórios.
- `.github/workflows/playwright.yml`: execução dos testes no GitHub Actions.

À medida que a cobertura crescer, vou acrescentar cenários para outros fluxos do EstoqueLab e ampliar as validações de exceção.

## Desafios encontrados

Um desafio foi preparar a sessão autenticada antes do teste de produto. Criei uma fixture que usa `E2E_USERNAME` e `E2E_PASSWORD`, realiza o login e confirma a mensagem de sucesso antes de liberar a página para o cenário. Essa preparação é usada pelo teste de produto; os testes de login e cadastro rodam separadamente.
