import { test } from '@playwright/test';
import { env } from '../../config/env';
import { LoginPage } from '../pages/login.page';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('user can log in with valid credentials', async () => {
    await loginPage.login(env.user, env.password);
    await loginPage.expectLoggedIn();
  });

  test('user cannot log in with an invalid password', async () => {
    await loginPage.login(env.user, 'wrong-password');
    await loginPage.expectLoginError(/invalid/i);
  });
});
