# 🎭 Aprendendo Playwright: minha jornada em automação de testes

![Playwright Tests](https://github.com/SEU-USUARIO/meu-curso-playwright/actions/workflows/playwright.yml/badge.svg)

Repositório onde registro meu aprendizado de **Playwright com TypeScript**, como parte da minha evolução na área de QA. Estudei com um plano de 8 semanas, montado com o apoio de uma IA (Claude), praticando e tirando dúvidas ao longo do caminho.

**Fase atual:** Semana 1 concluída. Próxima: Semana 2, Localizadores.

## 🛠️ Tecnologias

- Playwright Test
- TypeScript
- Node.js
- VS Code
- Git e GitHub

## 🚀 Como executar

```bash
git clone https://github.com/Nicholas-Prado/aprendendo-playwright
cd aprendendo-playwright
npm install
npx playwright install
npx playwright test
```

| Comando                                  | O que faz                         |
| ---------------------------------------- | --------------------------------- |
| `npx playwright test semana1`            | Roda apenas os testes da semana 1 |
| `npx playwright test --project=chromium` | Roda apenas no Chromium           |
| `npx playwright test --headed`           | Mostra o navegador                |
| `npx playwright test --ui`               | Abre o modo visual                |
| `npx playwright show-report`             | Abre o relatório HTML             |

## 🧪 O que estou testando

Aplicação de prática: [playwright.dev](https://playwright.dev)

| Cenário | O que valida |
| --- | --- |
| Título da aba | O title contém "Playwright" |
| Texto da tela inicial | O título principal (`h1`) exibe o texto esperado |
| Botão Get Started | O link está visível na página inicial |
| Link do Get Started | O clique leva a `/docs/intro` |
| Título da página Installation | O `h1` exibe "Installation" |
| Navegação até MCP | "Get Started" → menu "MCP" leva à URL correta |
| Submenu Locators | "Get Started" → menu lateral "Locators" leva à URL correta |

## 📚 O que aprendi

### Estrutura de um teste

- `import { test, expect }` traz as ferramentas do pacote `@playwright/test`.
- `test` cria o caso de teste, `page` representa a aba e `expect` faz a verificação.
- `async`/`await` fazem o código esperar as ações no navegador terminarem.

```typescript
test('texto tela inicial', async ({ page }) => {
  await page.goto('https://playwright.dev');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Playwright enables reliable web automation for testing, scripting, and AI agents.'
  );
});
```

### Localizadores

- `getByRole` busca pelo papel do elemento e é preferível a seletores CSS frágeis.
- O nome acessível (como o `aria-label="Main"` do menu) ajuda a limitar a busca.
- `exact: true` evita correspondências parciais.
- Guardar um locator em variável é útil quando ele é reutilizado.

```typescript
await page
  .getByRole('navigation', { name: 'Main' })
  .getByRole('link', { name: 'MCP', exact: true })
  .click();
```

### Asserções

| Asserção        | Verifica              |
| --------------- | --------------------- |
| `toHaveTitle`   | Nome da aba           |
| `toHaveURL`     | Endereço da página    |
| `toBeVisible`   | Se o elemento aparece |
| `toHaveText`    | Texto do elemento     |
| `toContainText` | Trecho do texto       |

### Expressões regulares

- `/Playwright/` verifica se o texto **contém** a palavra.
- `'Playwright'` exige o texto completo.
- A flag `i` ignora maiúsculas e minúsculas.

### Organização e execução

- `test.describe` agrupa testes e `test.beforeEach` evita repetir a preparação.
- Os navegadores são definidos em `projects`, no `playwright.config.ts`.
- Cada teste roda isolado, e os `workers` controlam o paralelismo.

## 💡 Dúvidas que viraram aprendizado

- **Title não é o mesmo que heading:** o title aparece na aba, e o heading, dentro da página.
- **50 testes não significam 50 abas abertas ao mesmo tempo:** cada aba é fechada ao fim do teste.
- **Um locator pode encontrar mais de um elemento:** nesse caso, é preciso refinar a busca.

## 🗺️ Roadmap

- [x] Semana 1: Fundamentos
- [ ] Semana 2: Localizadores
- [ ] Semana 3: Interações e esperas
- [ ] Semana 4: Page Object Model e fixtures
- [ ] Semana 5: Dados, mocks e testes de API
- [ ] Semana 6: Testes visuais, acessibilidade e multi-navegador
- [ ] Semana 7: Depuração e CI/CD
- [ ] Semana 8: Projeto final