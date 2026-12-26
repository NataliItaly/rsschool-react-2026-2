import { test, expect } from '@playwright/test';

test('user can open character details', async ({ page }) => {
  // Mock the characters list
  await page.route('**/api/character?**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: 1,
          pages: 1,
          next: null,
          prev: null,
        },
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            status: 'Alive',
            species: 'Human',
            gender: 'Male',
            image: '',
          },
        ],
      }),
    });
  });

  // Mock the details request
  await page.route('**/api/character/1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        gender: 'Male',
        image: '',
        location: {
          name: 'Earth (C-137)',
        },
      }),
    });
  });

  await page.goto('/?page=1');

  // Wait for the list
  const characterCard = page.getByRole('button', {
    name: /Rick Sanchez/,
  });

  await expect(characterCard).toBeVisible();

  // Open details
  await characterCard.click();

  // Check URL
  await expect(page).toHaveURL(/\/character\/1\?page=1$/);

  // Check details panel
  await expect(page.getByRole('heading', { name: 'Rick Sanchez', level: 2 })).toBeVisible();

  // The original list should remain visible
  await expect(characterCard).toBeVisible();

  await expect(page.getByText('Earth', { exact: true })).toBeVisible();
});

test('user can close character details', async ({ page }) => {
  // Mock the characters list
  await page.route('**/api/character?**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: 1,
          pages: 1,
          next: null,
          prev: null,
        },
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            status: 'Alive',
            species: 'Human',
            gender: 'Male',
            image: '',
          },
        ],
      }),
    });
  });

  // Mock the details request
  await page.route('**/api/character/1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        gender: 'Male',
        image: '',
        location: {
          name: 'Earth (C-137)',
        },
      }),
    });
  });

  await page.goto('/?page=1');

  const characterCard = page.getByRole('button', {
    name: /Rick Sanchez/,
  });

  await expect(characterCard).toBeVisible();

  await characterCard.click();

  await expect(page).toHaveURL(/\/character\/1\?page=1$/);

  await page.getByRole('button', { name: 'Close details' }).click();

  await expect(page.getByRole('heading', { name: 'Rick Sanchez', level: 2 })).toHaveCount(0);

  await expect(page).toHaveURL(/\/\?page=1$/);
  await expect(characterCard).toBeVisible();
});
