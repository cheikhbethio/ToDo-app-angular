import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Task } from "../../../app.type";


export const {
	addTask,
	deleteTask,
	updateTask,
	loadTasks,
	loadTasksSuccess
} = createActionGroup({
	source: 'Task',
	events: {
		'Add Task': props<{ task: Task }>(),
		'Delete Task': props<{ id: string }>(),
		'Update Task': props<{ task: Task }>(),
		'Load Tasks': emptyProps(),
		'Load Tasks Success': props<{ tasks: Task[] }>()
	}
});