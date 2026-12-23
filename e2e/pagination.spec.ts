import { test, expect } from '@playwright/test';

test('user can navigate to the next page', async ({ page }) => {
  await page.route('**/api/character?**', async (route) => {
    const url = new URL(route.request().url());
    const currentPage = url.searchParams.get('page');

    const character = currentPage === '2' ? 'Morty Smith' : 'Rick Sanchez';

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: 2,
          pages: 2,
          next: currentPage === '1' ? 'https://rickandmortyapi.com/api/character?page=2' : null,
          prev: currentPage === '2' ? 'https://rickandmortyapi.com/api/character?page=1' : null,
        },
        results: [
          {
            id: currentPage === '2' ? 2 : 1,
            name: character,
            status: 'Alive',
            species: 'Human',
            gender: 'Male',
            image: '',
          },
        ],
      }),
    });
  });

  await page.goto('/?page=1');

  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL(/page=2/);
  await expect(page.getByText('Morty Smith')).toBeVisible();
  await expect(page.getByText('Rick Sanchez')).not.toBeVisible();
});
