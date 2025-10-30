import {  inject } from "@angular/core";
import { DataCatStatusService } from "../../repository/data-cat-status-service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { loadCategories, loadCategoriesSuccess } from "../actions/cat.action";
import { map, switchMap } from "rxjs";
import { Category } from "../../../app.type";

export const loadCategoriesEffect = createEffect(
	(actions$ = inject(Actions), dataCatStatusService = inject(DataCatStatusService)) => {
		return actions$.pipe(
			ofType(loadCategories),
			switchMap(() =>
				dataCatStatusService.getCategories().pipe(
					map((categories: Category[]) => loadCategoriesSuccess({ categories }))
				)
			)
		);
	}, 
	{ functional: true }
);