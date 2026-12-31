# 🎭 Aprendendo Playwright: minha jornada em automação de testes

![Playwright Tests](https://github.com/Nicholas-Prado/aprendendo-playwright/actions/workflows/playwright.yml/badge.svg)

Repositório onde registro meu aprendizado de **Playwright com TypeScript**, como parte da minha evolução na área de QA. Estudei com um plano de 8 semanas, montado com o apoio de uma IA (Claude), praticando e tirando dúvidas ao longo do caminho.

**Fase atual:** Semanas 1, 2 e 3 concluídas. Próxima: Semana 4, Page Object Model e fixtures.

## 🛠️ Tecnologias

- Playwright Test
- TypeScript
- Node.js
- VS Code
- Git e GitHub

## 🚀 Como executar

```bash
git clone https://github.com/Nicholas-Prado/aprendendo-playwright.git
cd aprendendo-playwright
npm install
npx playwright install
npx playwright test
```

| Comando                                  | O que faz                         |
| ---------------------------------------- | --------------------------------- |
| `npx playwright test semana1`            | Roda apenas os testes da semana 1 |
| `npx playwright test semana2`            | Roda apenas os testes da semana 2 |
| `npx playwright test semana3`            | Roda apenas os testes da semana 3 |
| `npx playwright test --project=chromium` | Roda apenas no Chromium           |
| `npx playwright test --headed`           | Mostra o navegador                |
| `npx playwright test --ui`               | Abre o modo visual                |
| `npx playwright show-report`             | Abre o relatório HTML             |

## 🧪 O que estou testando

### Semana 1: [playwright.dev](https://playwright.dev)

| Cenário | O que valida |
| --- | --- |
| Título da aba | O title contém "Playwright" |
| Texto da tela inicial | O título principal (`h1`) exibe o texto esperado |
| Botão Get Started | O link está visível na página inicial |
| Link do Get Started | O clique leva a `/docs/intro` |
| Título da página Installation | O `h1` exibe "Installation" |
| Navegação até MCP | "Get Started" → menu "MCP" leva à URL correta |
| Submenu Locators | "Get Started" → menu lateral "Locators" leva à URL correta |

### Semana 2: [SauceDemo](https://www.saucedemo.com)

| Cenário | O que valida |
| --- | --- |
| Login válido | Redireciona para o inventário e exibe "Products" |
| Usuário bloqueado | Exibe a mensagem de erro e permanece na tela de login |
| Exibição dos produtos (6 testes) | Cada produto aparece no inventário |
| Adição ao carrinho (6 testes) | O botão muda para "Remove" e o contador mostra 1 |

### Semana 3: fluxo de compra no [SauceDemo](https://www.saucedemo.com)

| Cenário | O que valida |
| --- | --- |
| Adição ao carrinho | O contador mostra 1 |
| Preenchimento do checkout | Os dados levam ao resumo da compra |
| Finalização da compra | O produto do resumo é o escolhido e a confirmação aparece |
| CEP vazio | A mensagem de erro é exibida |
| Ordenação por preço | Cada preço é menor ou igual ao próximo |

### Semana 3: elementos dinâmicos no [The Internet](https://the-internet.herokuapp.com)

| Cenário | O que valida |
| --- | --- |
| Checkboxes | Marcar e desmarcar |
| File Upload | A confirmação e o nome do arquivo enviado |
| Drag and Drop | As colunas trocam de conteúdo (pendente no WebKit) |
| Alert | A mensagem após aceitar o alerta |
| Confirm | Os resultados de OK e de Cancelar |
| Prompt | O texto digitado aparece no resultado |
| Dynamic Loading | "Hello World!" fica visível após o carregamento |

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
- `getByPlaceholder` encontra campos pelo texto de exemplo, como "Username".
- `getByText` encontra elementos pelo texto visível.
- `getByTestId` usa atributos criados para testes (no SauceDemo, `data-test`, configurado em `testIdAttribute`).
- `filter({ hasText })` escolhe, entre vários elementos, o que contém determinado texto. Ele compara o texto visível, não atributos como `data-test`.

```typescript
const card = page.getByTestId('inventory-item').filter({ hasText: produto });

await card.getByRole('button', { name: 'Add to cart' }).click();
```

```typescript
await page
  .getByRole('navigation', { name: 'Main' })
  .getByRole('link', { name: 'MCP', exact: true })
  .click();
```

### Interações e esperas

- `check`, `uncheck`, `selectOption`, `setInputFiles` e `dragTo` simulam as ações do usuário.
- **Auto-waiting:** antes de agir, o Playwright espera o elemento estar pronto, e as asserções em elementos tentam de novo até o tempo limite.
- `waitForTimeout` deve ser evitado: uma pausa fixa deixa o teste lento ou instável.
- `page.on('dialog')` precisa ser registrado antes do clique que abre o alerta.
- **Falso positivo:** `toHaveText` pode passar em um elemento oculto. Para saber se ele apareceu, use `toBeVisible`.
- No Drag and Drop, a coluna B ficou vazia no WebKit. O cenário está marcado com `test.fixme` nesse navegador.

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
- Uma função `login()` evita repetir os mesmos passos.
- Um laço `for` gera um teste para cada produto. Os nomes precisam ser únicos, por isso usam crase: `` `exibe o produto ${produto}` ``.

## 💡 Dúvidas que viraram aprendizado

- **Title não é o mesmo que heading:** o title aparece na aba, e o heading, dentro da página.
- **50 testes não significam 50 abas abertas ao mesmo tempo:** cada aba é fechada ao fim do teste.
- **Um locator pode encontrar mais de um elemento:** nesse caso, é preciso refinar a busca.

## 🗺️ Roadmap

- [x] Semana 1: Fundamentos
- [x] Semana 2: Localizadores
- [x] Semana 3: Interações e esperas
- [ ] Semana 4: Page Object Model e fixtures
- [ ] Semana 5: Dados, mocks e testes de API
- [ ] Semana 6: Testes visuais, acessibilidade e multi-navegador
- [ ] Semana 7: Depuração e CI/CD
- [ ] Semana 8: Projeto final