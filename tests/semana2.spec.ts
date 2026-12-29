import { test, expect, type Page } from '@playwright/test';

const site = 'https://www.saucedemo.com/';

const produtos = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

async function login(page: Page, usuario: string) {
  await page.getByPlaceholder('Username').fill(usuario);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

test.beforeEach(async ({page}) => {
        await page.goto(site);
})

test.describe('Testes de login', () => {
    test('Login correto', async({page}) => {
        await login(page, 'standard_user');
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.getByText('Products', { exact: true })).toBeVisible();
    });
    test('Login locked out', async({page}) => {
        await login(page, 'locked_out_user');
        await expect(page
            .getByText('Epic sadface: Sorry, this user has been locked out.', { exact: true }))
            .toBeVisible();
        await expect(page).toHaveURL(site);
    });
});

test.describe('Validar produtos no inventario', () => {
    test.beforeEach('Login', async({page}) => {
        await login(page, 'standard_user');
    });

    for(const produto of produtos){
        test(`exibe o produto ${produto}`, async ({page}) => {
            await expect(page.getByText(produto, {exact:true})).toBeVisible();
        })
    }
});

test.describe('Adicionar produto ao carrinho', () => {
    test.beforeEach('Login', async({page}) => {
        await login(page, 'standard_user');
    });

    for (const produto of produtos) {
        test(`exibe o produto ${produto}`, async ({ page }) => {
            await expect(page.getByText(produto, { exact: true })).toBeVisible();
        });
        test(`adiciona ${produto} ao carrinho`, async ({ page }) => {
            const card = page.getByTestId('inventory-item').filter({ hasText: produto });
            await card.getByRole('button', { name: 'Add to cart' }).click();
            await expect(card.getByRole('button', { name: 'Remove' })).toBeVisible();
            await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        });
    }
});