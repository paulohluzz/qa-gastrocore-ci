import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Helena Tavares/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Painel Executivo & CMV' }),
  ).toBeVisible();
});

test('acessa o painel executivo com o perfil de demonstração', async ({
  page,
}) => {
  await expect(page.getByText('Helena Tavares')).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Central de Ações Imediatas' }),
  ).toBeVisible();
});

test('filtra o painel por uma unidade operacional', async ({ page }) => {
  const unitSelector = page.getByRole('combobox', {
    name: 'Selecionar unidade operacional',
  });

  await unitSelector.selectOption({
    label: 'IND-01 · Industrial Metalmecânica',
  });

  await expect(unitSelector.locator('option:checked')).toHaveText(
    /IND-01 · Industrial Metalmecânica/,
  );
});

test('abre fichas técnicas e pesquisa uma receita', async ({ page }) => {
  await page.getByRole('button', { name: 'Fichas Técnicas' }).click();
  await expect(
    page.getByRole('heading', { name: 'Fichas Técnicas & POP' }),
  ).toBeVisible();

  await page.getByRole('textbox', { name: 'Buscar receita ou POP...' }).fill(
    'Molho Tártaro',
  );
  await expect(
    page.getByRole('heading', {
      name: 'Molho Tártaro Artesanal para Peixes e Saladas',
    }),
  ).toBeVisible();
});
