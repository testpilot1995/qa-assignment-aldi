import { existsSync } from 'node:fs';

const envFile = 'tests/config/.env';
if (existsSync(envFile)) process.loadEnvFile(envFile);

const { TEST_USER, TEST_PASSWORD } = process.env;
if (!TEST_USER || !TEST_PASSWORD) {
  throw new Error('TEST_USER and TEST_PASSWORD must be set in tests/config/.env');
}

export const env = {
  baseUrl: process.env.BASE_URL ?? 'http://localhost:4200',
  user: TEST_USER,
  password: TEST_PASSWORD,
  apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:3000',
};
