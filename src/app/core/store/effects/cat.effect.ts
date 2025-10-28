import {  Injectable } from "@angular/core";
import { DataCatStatusService } from "../../repository/data-cat-status-service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { loadCategories, loadCategoriesSuccess } from "../actions/cat.action";
import { map, switchMap } from "rxjs";
import { Category } from "../../../app.type";



@Injectable()
export class CatEffect { 

	loadCategories$;
	
	constructor(private actions: Actions, private dataCatStatusService: DataCatStatusService	) {
		console.log('========CatEffect initialized', actions);
		this.loadCategories$ = createEffect(() =>
			this.actions.pipe(
				ofType(loadCategories),
				switchMap(() =>
					this.dataCatStatusService.getCategories().pipe(
						map((categories: Category[]) => loadCategoriesSuccess({ categories }))
					)
				)
			)
		);
	}



}