# ALDI QA Assignment

UI and API tests with Playwright and TypeScript, plus manual testing documents.

## Contents

| Task | Where |
|---|---|
| Manual testing and bug report | [docs/manual-testing](docs/manual-testing/ALDI_Manual_Testing_Bug_Report.docx.pdf) |
| UI tests (Login) | `tests/ui` |
| API tests (Tasks) | `tests/api` |
| Bonus | [docs/bonus](docs/bonus/ALDI_Bonus.pdf) |

## Assumptions

The Angular app and the Tasks API are not provided. The tests target an assumed app and API:

- The login page is at `/login` and uses `data-testid` attributes. A successful login leaves `/login` and shows a logout button. An invalid password shows an error containing "invalid".
- The task model and status codes follow common REST conventions (see the table below).

## Prerequisites

Node.js 20.12 or newer. The config loads `.env` with `process.loadEnvFile`, which older versions lack. The version used for development is pinned in `.nvmrc`.

## Setup

```bash
npm install
npx playwright install chromium
```

Copy `tests/config/env.example` to `tests/config/.env` (ignored by git) and fill it in:

| Variable | Example |
|---|---|
| `BASE_URL` | `http://localhost:4200` |
| `TEST_USER` | `test.user` |
| `TEST_PASSWORD` | `Password123!` |
| `API_BASE_URL` | `http://localhost:3000` |

## Run

```bash
npm test           # all tests
npm run ui-test    # UI tests only
npm run api-test   # API tests only
npm run typecheck  # TypeScript check
```

## Structure

```
tests/
  config/   env.ts, env.example
  ui/       pages/ (page objects), modules/const/, spec/
  api/      modules/ (request, types, const), spec/
```

## UI tests: Login

`tests/ui/spec/login.spec.ts` checks a successful login and a failed login with an invalid password.
Locators live in a page object (`tests/ui/pages/login.page.ts`).

## API tests: Tasks

`tests/api/spec/tasks.spec.ts` has one test per endpoint. Every test creates its own task, and an `afterEach` hook deletes it.

| Request | Expected |
|---|---|
| `POST /tasks` | `201`, the created task with an `id` |
| `GET /tasks/{id}` | `200`, the task |
| `PUT /tasks/{id}` | `200`, the updated task |
| `DELETE /tasks/{id}` | `204`, a later `GET` returns `404` |

Task model:

```json
{ "id": 1, "title": "Buy milk", "description": "Optional", "completed": false }
```

## Design decisions

- **Fully parallel run.** No test depends on data from another one. Each test also removes its own tasks, which makes the run order irrelevant.
- **`expect*` helpers in the page object.** They are reusable assertion steps built on web-first assertions that wait for the page. The spec still reads as the test flow. Actions and checks stay apart: `login()` only fills the form and clicks.
- **Exact URL check.** The login check compares `url.pathname` with `/login`. A regex would also match a path like `/login-help`.
- **PUT sends the full object.** PUT replaces the resource. The `TaskUpdate` type requires every field, so a partial body does not compile.
