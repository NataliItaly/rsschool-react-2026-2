import { test, expect } from '@playwright/test';

test('user can search for a character', async ({ page }) => {
  let requestedSearch = '';

  await page.route('**/api/character?**', async (route) => {
    const url = new URL(route.request().url());
    requestedSearch = url.searchParams.get('name') ?? '';

    const characters =
      requestedSearch.toLowerCase() === 'morty'
        ? [
            {
              id: 2,
              name: 'Morty Smith',
              status: 'Alive',
              species: 'Human',
              gender: 'Male',
              image: '',
            },
          ]
        : [];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: characters.length,
          pages: characters.length ? 1 : 0,
          next: null,
          prev: null,
        },
        results: characters,
      }),
    });
  });

  await page.goto('/?page=1');

  const searchInput = page.locator('.search__input');

  await searchInput.fill('Morty');

  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/search=Morty/);

  await expect(page.getByText('Morty Smith')).toBeVisible();

  expect(requestedSearch).toBe('Morty');
  await expect(page.getByText('Rick Sanchez')).not.toBeVisible();
});

test('user can clear search and return to the full list', async ({ page }) => {
  await page.route('**/api/character?**', async (route) => {
    const url = new URL(route.request().url());
    const search = url.searchParams.get('name') ?? '';

    const characters =
      search.toLowerCase() === 'morty'
        ? [
            {
              id: 2,
              name: 'Morty Smith',
              status: 'Alive',
              species: 'Human',
              gender: 'Male',
              image: '',
            },
          ]
        : [
            {
              id: 1,
              name: 'Rick Sanchez',
              status: 'Alive',
              species: 'Human',
              gender: 'Male',
              image: '',
            },
            {
              id: 2,
              name: 'Morty Smith',
              status: 'Alive',
              species: 'Human',
              gender: 'Male',
              image: '',
            },
          ];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: characters.length,
          pages: 1,
          next: null,
          prev: null,
        },
        results: characters,
      }),
    });
  });

  await page.goto('/?page=2&search=Morty');

  const searchInput = page.locator('.search__input');
  const searchButton = page.getByRole('button', { name: 'Search' });

  await searchInput.fill('Morty');
  await searchButton.click();

  await expect(page.getByText('Morty Smith')).toBeVisible();

  await searchInput.fill('');
  await searchButton.click();

  await expect(page).toHaveURL(/page=1/);
  await expect(page).not.toHaveURL(/search=/);

  await expect(page.getByText('Rick Sanchez')).toBeVisible();
  await expect(page.getByText('Morty Smith')).toBeVisible();
});
