import { createFeature, createReducer, createSelector, on } from "@ngrx/store";
import { State } from "../type";
import { addTask, deleteTask, loadTasksSuccess, updateTask } from "../actions/task.action";
import { produce } from "immer";




export interface TaskState {
	tasks: State['tasks'];
}

const initialState: TaskState = {
	tasks: []
};

export const taskReducer = createReducer(
	initialState,
	on(addTask, (state, { task }) =>
		produce(state, draft => {
			draft.tasks.push(task);
		})
	),
	on(deleteTask, (state, { id }) =>
		produce(state, draft => {
			draft.tasks = draft.tasks.filter(t => t.id !== id);
		})
	),
	on(updateTask, (state, { task }) =>
		produce(state, draft => {
			const index = draft.tasks.findIndex(t => t.id === task.id);
			if (index !== -1) {
				draft.tasks[index] = task;
			}
		})
	),
	on(loadTasksSuccess, (state, { tasks }) =>
		produce(state, draft => {
			draft.tasks = tasks;
		})
	),
);

export const {
	name,
	selectTasksState,
	selectTasks,
	selectTaskById,
} = createFeature({
	name: 'tasks',
	reducer: taskReducer,
	extraSelectors: ({ selectTasks }) => ({
		selectTaskById: (taskId: string) => createSelector(
			selectTasks,
			(tasks) => tasks.find(task => task.id === taskId)
		)
	})
});