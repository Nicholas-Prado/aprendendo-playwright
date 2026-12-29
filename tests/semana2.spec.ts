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

    // Validação da adição dos produtos ao carrinho
    test('Adição produto Sauce Labs Backpack', async({page}) => {
        await page
            .getByTestId('add-to-cart-sauce-labs-backpack')
            .click();
        await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    });
    test('Adição produto Sauce Labs Bike Light', async({page}) => {
        await page
            .getByTestId('add-to-cart-sauce-labs-bike-light')
            .click();
        await expect(page.getByTestId('remove-sauce-labs-bike-light')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    });
    test('Adição produto Sauce Labs Bolt T-Shirt', async({page}) => {
        await page
            .getByTestId('add-to-cart-sauce-labs-bolt-t-shirt')
            .click();
        await expect(page.getByTestId('remove-sauce-labs-bolt-t-shirt')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    });
    test('Adição produto Sauce Labs Fleece Jacket', async({page}) => {
        await page
            .getByTestId('add-to-cart-sauce-labs-fleece-jacket')
            .click();
        await expect(page.getByTestId('remove-sauce-labs-fleece-jacket')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    }); 
    test('Adição produto Sauce Labs Onesie', async({page}) => {
        await page
            .getByTestId('add-to-cart-sauce-labs-onesie')
            .click();
        await expect(page.getByTestId('remove-sauce-labs-onesie')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    });
    test('Adição produto Test.allTheThings() T-Shirt (Red)', async({page}) => {
        await page
            .getByTestId('add-to-cart-test.allthethings()-t-shirt-(red)')
            .click();
        await expect(page.getByTestId('remove-test.allthethings()-t-shirt-(red)')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    });
});