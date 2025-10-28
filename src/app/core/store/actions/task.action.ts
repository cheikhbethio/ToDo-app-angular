import { createAction, props } from "@ngrx/store";
import { Task } from "../../../app.type";




export const addTask = createAction('[Task] Add Task', props<{ task: Task }>());

export const deleteTask = createAction('[Task] Delete Task', props<{ id: string }>());

export const updateTask = createAction('[Task] Update Task', props<{ task: Task }>());

export const loadTasks = createAction('[Task] Load Tasks');

export const loadTasksSuccess = createAction('[Task] Load Tasks Success', props<{ tasks: Task[] }>());
