export type Task = {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
};

export type TaskInput = Partial<Omit<Task, 'id'>>;

export type TaskUpdate = Required<Omit<Task, 'id'>>;
