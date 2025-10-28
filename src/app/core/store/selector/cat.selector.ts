import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CatState } from "../reducers/cat.reducers";



export const selectCatState = createFeatureSelector<CatState>('categories');

export const selectAllCategories = createSelector(
	selectCatState,
	(state: CatState) => state.categories
);

export const selectCategoryByName = (name: string) => createSelector(
	selectCatState,
	(state: CatState) => state.categories.find(category => category.name === name)
);
