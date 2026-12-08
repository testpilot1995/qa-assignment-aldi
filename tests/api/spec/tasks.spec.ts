import { expect, test } from '@playwright/test';
import type { Task, TaskInput, TaskUpdate } from '../modules/types/task.type';
import { TaskApi } from '../modules/request/tasks.request';

const newTask = (): TaskInput => ({
  title: `Task ${Date.now()}`,
  description: 'Created by API test',
  completed: false,
});

test.describe('Tasks API', () => {
  let api: TaskApi;
  let task: Task | undefined;

  test.beforeEach(({ request }) => {
    api = new TaskApi(request);
    task = undefined;
  });

  test.afterEach(async () => {
    if (task) await api.delete(task.id);
  });

  test('POST /tasks creates a task', async () => {
    const data = newTask();

    const response = await api.create(data);
    task = await response.json();

    expect(response.status()).toBe(201);
    expect(task).toMatchObject({ ...data, id: expect.any(Number) });
  });

  test.describe('with an existing task', () => {
    let existing: Task;

    test.beforeEach(async () => {
      const response = await api.create(newTask());
      expect(response.status()).toBe(201);
      existing = await response.json();
      task = existing;
    });

    test('GET /tasks/{id} returns the task', async () => {
      const response = await api.get(existing.id);

      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(existing);
    });

    test('PUT /tasks/{id} updates the task', async () => {
      const update: TaskUpdate = {
        title: 'Updated title',
        description: 'Updated description',
        completed: true,
      };

      const response = await api.update(existing.id, update);

      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual({ id: existing.id, ...update });
    });

    test('DELETE /tasks/{id} deletes the task', async () => {
      const response = await api.delete(existing.id);

      expect(response.status()).toBe(204);
      expect((await api.get(existing.id)).status()).toBe(404);
    });
  });
});
