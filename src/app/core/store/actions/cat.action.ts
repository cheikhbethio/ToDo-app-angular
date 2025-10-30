import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Category } from "../../../app.type";

export const {
	loadCategories,
	loadCategoriesSuccess
} = createActionGroup({
	source: 'Category',
	events: {
		'Load Categories': emptyProps(),
		'Load Categories Success': props<{ categories: Category[] }>()
	}
});

