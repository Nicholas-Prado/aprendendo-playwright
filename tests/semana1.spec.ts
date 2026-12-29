import {test, expect} from '@playwright/test';

const site = 'https://playwright.dev/';

test.describe('Pagina inicial', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(site);
    })

    test('tem titulo', async({page}) => {
        await expect(page).toHaveTitle(/Playwright/);
    });

    test('texto tela inicial', async({page}) =>{
        await expect(page.getByRole('heading', {level:1})).toHaveText("Playwright enables reliable web automation for testing, scripting, and AI agents.");
    });


});

test.describe('A partir do Get Started', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(site);
    });

    test('Get Started visivel', async({page}) => {
        await expect(page.getByRole('link', {name: 'Get Started'})).toBeVisible();
    });

    test('Validar link do Get Started', async({page}) => {
        await page.getByRole('link', {name: 'Get Started'}).click();

        await expect(page).toHaveURL('https://playwright.dev/docs/intro');
    });

    test('Validar titulo pagina Get Started', async({page}) => {
        await page.goto('https://playwright.dev/docs/intro');

        await expect(page.getByRole('heading', {level: 1})).toHaveText('Installation');
    });

});

test.describe('Clicando em Menu e Submenu', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(site);
    });

    test('link MCP e validar nav', async ({page}) => {
        await page.getByRole('link', {name: 'Get Started'}).click();

        await page
            .getByRole('navigation', {name: 'Main'})
            .getByRole('link', {name: 'MCP', exact: true})
            .click();

        await expect(page).toHaveURL('https://playwright.dev/mcp/introduction');
    });

    test('Submenu Locator', async ({page}) => {
        await page.getByRole('link', {name: 'Get Started'}).click()

        await page
            .getByRole('navigation', {name: 'Docs sidebar'})
            .getByRole('link', {name: 'Locators', exact: true})
            .click();
        
        await expect(page).toHaveURL('https://playwright.dev/docs/locators');
    });
})
