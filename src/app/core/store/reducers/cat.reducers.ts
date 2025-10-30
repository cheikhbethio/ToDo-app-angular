import { createFeature, createReducer, createSelector, on } from "@ngrx/store";
import { produce } from "immer";
import { loadCategoriesSuccess } from "../actions/cat.action";
import { State } from "../type";



export interface CatState {
	categories: State['categories'];
}

const initialState: CatState = {
	categories: []
};

export const catReducer = createReducer(
	initialState,
	on(loadCategoriesSuccess, (state, { categories }) =>
		produce(state, draft => {
			draft.categories = categories;
		})
	),
);


export const {
	name,
	selectCategoriesState,
	selectCategories
} = createFeature({
	name: 'categories',
	reducer: catReducer,
	extraSelectors: ({ selectCategories }) => ({
		selectCategoryByName: (name: string) => createSelector(
			selectCategories,
			(categories) => categories.find(category => category.name === name)
		)
	})
});