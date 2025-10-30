import { inject } from "@angular/core";
import { Actions, createEffect, FunctionalEffect, ofType } from "@ngrx/effects";
import { DataTaskService } from "../../repository/data-task-service";
import { loadTasks, loadTasksSuccess } from "../actions/task.action";
import { switchMap, map } from "rxjs";
import { Task } from "../../../app.type";

export const loadTasksEffect: FunctionalEffect = createEffect(
	(actions$ = inject(Actions), dataTaskService = inject(DataTaskService)) => {
		return actions$.pipe(
			ofType(loadTasks),
			switchMap(() =>
				dataTaskService.getTasks().pipe(
					map((tasks: Task[]) => loadTasksSuccess({ tasks }))
				)
			)
		);
	}, 
	{ functional: true }
);