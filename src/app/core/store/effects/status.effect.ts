import {  inject } from "@angular/core";
import { DataCatStatusService } from "../../repository/data-cat-status-service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { loadStatuses, loadStatusesSuccess } from "../actions/status.action";
import { map, switchMap } from "rxjs";
import { Status } from "../../../app.type";


export const loadStatusesEffect = createEffect(
	(actions$ = inject(Actions), dataCatStatusService = inject(DataCatStatusService)) => {
		return actions$.pipe(
			ofType(loadStatuses),
			switchMap(() =>
				dataCatStatusService.getStatuses().pipe(
					map((statuses: Status[]) => loadStatusesSuccess({ statuses }))
				)
			)
		);
	}, 
	{ functional: true }
);
