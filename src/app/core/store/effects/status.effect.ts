import {  Injectable } from "@angular/core";
import { DataCatStatusService } from "../../repository/data-cat-status-service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { loadStatuses, loadStatusesSuccess } from "../actions/status.action";
import { map, switchMap } from "rxjs";
import { Status } from "../../../app.type";



@Injectable()
export class StatusEffect {
	loadStatuses$;
	
	 constructor(private action: Actions, private dataCatStatusService: DataCatStatusService	) {
		console.log('========StatusEffect initialized');
		this.loadStatuses$ = createEffect(() =>
			this.action.pipe(
				ofType(loadStatuses),
				switchMap(() =>
					this.dataCatStatusService.getStatuses().pipe(
						map((statuses: Status[]) => loadStatusesSuccess({ statuses }))
					)
				)
			)
		);	
	 }
	
	
}