import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { DataTaskService } from "../../repository/data-task-service";
import { loadTasks, loadTasksSuccess } from "../actions/task.action";
import { switchMap, map } from "rxjs";
import { Task } from "../../../app.type";



@Injectable()
export class TaskEffects {
	loadTasks$;

	constructor(
		private actions: Actions,
		private dataTaskService: DataTaskService) { 
		console.log('========TaskEffects initialized', actions);
			this.loadTasks$ = createEffect(() =>
				this.actions.pipe(
					ofType(loadTasks),
					switchMap(() =>
						this.dataTaskService.getTasks().pipe(
							map((tasks: Task[]) => loadTasksSuccess({ tasks }))
						)
					)
				)
			);
		}

}
