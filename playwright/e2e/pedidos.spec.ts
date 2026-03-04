import { test, expect } from '@playwright/test'

/// AAA - Arrange, Act, Assert

test('deve consultar um pedido aprovado', async ({ page }) => {
  //*Arrange
  await page.goto('http://localhost:5173/')
  await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')
  await page.getByRole('link', { name: 'Consultar Pedido' }).click()
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido')

  //*Act

  // await page.locator('//lable[text()="Número do Pedido"]/..//input').fill('VLO-H05ALF')
  // await page.getByLabel('Número do Pedido').fill('VLO-H05ALF')
  // await page.getByPlaceholder('Ex: VLO-ABC123').fill('VLO-H05ALF')

  await page.getByRole('textbox', { name: 'Número do Pedido' }).fill('VLO-H05ALF')
  await page.getByRole('button', { name: 'Buscar Pedido' }).click();


  //*Assert
  // sleep >> await page.waitForTimeout(10000) //espera 10 segundos para o pedido ser encontrado. 
  // Não é a melhor forma de fazer isso, é  apior.

  await expect(page.getByText('VLO-H05ALF')).toBeVisible({timeout: 10_000})
  await expect(page.getByText('APROVADO')).toBeVisible()

  //await expect(page.getByTestId('order-result-id')).toBeVisible({timeout: 10_000}) 
  //await expect(page.getByTestId('order-result-id')).toContainText('VLO-H05ALF')

  //await expect(page.getByTestId('order-result-status')).toBeVisible()
  //await expect(page.getByTestId('order-result-status')).toContainText('APROVADO')
})   