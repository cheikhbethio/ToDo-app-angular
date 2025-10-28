import { createAction, props } from "@ngrx/store";
import { Category } from "../../../app.type";

export const loadCategories = createAction('[Category] Load Categories');

export const loadCategoriesSuccess = createAction(
	'[Category] Load Categories Success',
	props<{ categories: Category[] }>()
);
