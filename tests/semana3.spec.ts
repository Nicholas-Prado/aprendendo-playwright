import { test, expect, type Page } from '@playwright/test';

const siteSauce = 'https://www.saucedemo.com/';
const siteInternet = 'https://the-internet.herokuapp.com';

async function login(page: Page, usuario: string){
    await page.getByPlaceholder('Username').fill(usuario);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login', exact: true}).click();
}

test.describe('Fluxo de Compra no SauceDemo', () => {
    test.beforeEach(async ({page}) =>{
        await page.goto(siteSauce);
    });

    test.beforeEach(async ({page}) =>{
        await login(page, 'standard_user');
    });

    test('Adição de produto ao carrinho', async ({page}) =>{

        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    })
    test('Preenchimento do Checkout', async ({page}) =>{

        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        await page.getByTestId('shopping-cart-badge').click();

        //Pagina do checkout
        await expect(page).toHaveURL(`${siteSauce}cart.html`);
        await page.getByRole('button', {name: 'Checkout', exact: true}).click();
        
        //Pagina dos dados
        await expect(page).toHaveURL(`${siteSauce}checkout-step-one.html`);
        await page.getByPlaceholder('First Name').fill('Noike');
        await page.getByPlaceholder('Last Name').fill('Prado');
        await page.getByPlaceholder('Zip/Postal Code').fill('99500000');
        await page.getByRole('button', {name: 'Continue', exact: true}).click();
        await expect(page).toHaveURL(`${siteSauce}checkout-step-two.html`);
      
    })
    test('Finalização de compra', async ({page}) =>{

          const produtoEscolhido = await page
                    .getByTestId('inventory-item-name')
                    .filter({ hasText: 'Sauce Labs Backpack' })
                    .innerText();

        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        await page.getByTestId('shopping-cart-badge').click();

        //Pagina do checkout
        await expect(page).toHaveURL(`${siteSauce}cart.html`);
        await page.getByRole('button', {name: 'Checkout', exact: true}).click();
        
        //Pagina dos dados
        await expect(page).toHaveURL(`${siteSauce}checkout-step-one.html`);
        await page.getByPlaceholder('First Name').fill('Noike');
        await page.getByPlaceholder('Last Name').fill('Prado');
        await page.getByPlaceholder('Zip/Postal Code').fill('99500000');
        await page.getByRole('button', {name: 'Continue', exact: true}).click();
        await expect(page).toHaveURL(`${siteSauce}checkout-step-two.html`);

        //Finalização da compra
        await expect(page.getByTestId('inventory-item-name')).toHaveText(produtoEscolhido);
        await page.getByRole('button', {name: 'Finish', exact: true}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')
        await expect(page.getByText('Thank you for your order!')).toBeVisible();

    })
    
    test('Validar campo vazio no checkout e mensagem de erro', async ({page}) =>{

        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');
        await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
        await page.getByTestId('shopping-cart-badge').click();

        //Pagina do checkout
        await expect(page).toHaveURL(`${siteSauce}cart.html`);
        await page.getByRole('button', {name: 'Checkout', exact: true}).click();
        
        //Pagina dos dados
        await expect(page).toHaveURL(`${siteSauce}checkout-step-one.html`);
        await page.getByPlaceholder('First Name').fill('Noike');
        await page.getByPlaceholder('Last Name').fill('Prado');
        await page.getByPlaceholder('Zip/Postal Code').fill('');
        await page.getByRole('button', {name: 'Continue', exact: true}).click();
        await expect(page.getByRole('alert')).toHaveText('Error: Postal Code is required');   
    })
    test('Ordenação de produtos por preço', async ({page}) =>{
        await page
            .getByTestId('product-sort-container')
            .selectOption('lohi');

        //valida se existem todos os 6 itens na página
        const precos = page.getByTestId('inventory-item-price');
        await expect(precos).toHaveCount(6);

        //ajusta o valores pra números
        const textos = await precos.allInnerTexts();
        const valores = textos.map(texto => Number(texto.replace('$', '')));

        //compara se o primeiro produto é mais barato ou tem o mesmo valor que o proximo
        for (let i = 0; i < valores.length - 1; i++) {
            expect(valores[i]).toBeLessThanOrEqual(valores[i + 1]);
        }
    })
})

test.describe('The Internet', () => {
    test.beforeEach(async ({page}) =>{
        await page.goto(siteInternet);
    });

    test('Checkboxes', async ({page}) => {
        await page.goto(`${siteInternet}/checkboxes`)

        //Valida status da primeira checkbox antes e depois de seleciona-la
        const checkbox1 = page.getByRole('checkbox').nth(0);
        await expect(checkbox1).not.toBeChecked();
        await checkbox1.check();
        await expect(checkbox1).toBeChecked();

        //Valida status da segunda checkbox antes e depois de seleciona-la
        const checkbox2 = page.getByRole('checkbox').nth(1);
        await expect(checkbox2).toBeChecked();
        await checkbox2.uncheck();
        await expect(checkbox2).not.toBeChecked();

    })
    
    test('File Upload', async ({page}) => {
        const arquivoUtilizado = 'arquivo1.txt';

        await page.goto(`${siteInternet}/upload`);

        await page
            .locator('#file-upload')
            .setInputFiles(`arquivos/${arquivoUtilizado}`);
        await page.getByRole('button', {name: 'Upload', exact: true}).click();

        await expect(page.getByText('File Uploaded!')).toBeVisible();
        await expect(page.locator('#uploaded-files')).toHaveText(arquivoUtilizado);
    })
    
    test('Drag and Drop', async ({page, browserName}) => {
        test.fixme(browserName === 'webkit', 'No WebKit, a coluna B fica vazia após o dragTo');

    
        await page.goto(`${siteInternet}/drag_and_drop`);
        const coluna1 = page.locator('#column-a');
        const coluna2 = page.locator('#column-b');        

        await expect(coluna1).toHaveText('A');
        await expect(coluna2).toHaveText('B');
        await coluna1.dragTo(coluna2);
        await expect(coluna1).toHaveText('B');
        await expect(coluna2).toHaveText('A');

    })
    
    test.describe('JavaScript Alerts', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto(`${siteInternet}/javascript_alerts`);
        });

        test('Alert', async ({ page }) => {
            //prepara para a reacao
            page.on('dialog', dialog => dialog.accept());

            //clica para acionar a reação
            await page.getByRole('button', {name: 'Click for JS Alert', exact: true}).click();
            await expect(page.getByText('You successfully clicked an alert')).toBeVisible();

        });
        test('JS Confirm: Selecionando opção OK', async ({ page }) => {
            //prepara para a reacao
            page.on('dialog', dialog => dialog.accept());

            //clica para acionar a reação
            await page.getByRole('button', {name: 'Click for JS Confirm', exact: true}).click();
            await expect(page.locator('#result')).toHaveText('You clicked: Ok');

        });
        test('JS Confirm: Selecionando opção cancelar', async ({ page }) => {
            //prepara para a reacao
            page.on('dialog', dialog => dialog.dismiss());

            //clica para acionar a reação
            await page.getByRole('button', {name: 'Click for JS Confirm', exact: true}).click();
            await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

        });

        test('Prompt', async ({ page }) => {
            const conteudoPrompt = 'testando JavaScript Alerts';

            //prepara para a reacao
            page.on('dialog', dialog => dialog.accept(conteudoPrompt));

            //clica para acionar a reação
            await page.getByRole('button', {name: 'Click for JS Prompt', exact: true}).click();
            await expect(page.getByText(`You entered: ${conteudoPrompt}`)).toBeVisible();

        });
    });
    test('Dynamic Loading', async ({page}) => {
        await page.goto(`${siteInternet}/dynamic_loading/1`);

        await page.getByRole('button', {name: 'Start', exact: true}).click();
        await expect(page.locator('#finish')).toBeVisible({timeout: 10_000 });
        await expect(page.locator('#finish')).toHaveText('Hello World!');
    });
    
})