import { createFeatureSelector, createSelector } from '@ngrx/store';
import { State } from '../type';
import { TaskState } from '../reducers/task.reducers';

// Sélecteur de la feature 'tasks'
export const selectTaskState = createFeatureSelector<TaskState>('tasks');

// Sélecteur pour la liste des tâches
export const selectAllTasks = createSelector(
	selectTaskState,
	(state: TaskState) => state.tasks
);

// Sélecteur pour une tâche par id
export const selectTaskById = (taskId: string) => createSelector(
	selectTaskState,
	(state: TaskState) => state.tasks.find(task => task.id === taskId)
);