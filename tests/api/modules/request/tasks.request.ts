import type { APIRequestContext } from '@playwright/test';
import { TASKS, taskById } from '../const/paths';
import type { TaskInput, TaskUpdate } from '../types/task.type';

export class TaskApi {
  constructor(private readonly request: APIRequestContext) {}

  create(task: TaskInput) {
    return this.request.post(TASKS, { data: task });
  }

  get(id: number) {
    return this.request.get(taskById(id));
  }

  update(id: number, task: TaskUpdate) {
    return this.request.put(taskById(id), { data: task });
  }

  delete(id: number) {
    return this.request.delete(taskById(id));
  }
}

