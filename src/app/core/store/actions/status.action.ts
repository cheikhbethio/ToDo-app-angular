import {  createActionGroup, emptyProps, props } from "@ngrx/store";
import { Status } from "../../../app.type";

export const {
	loadStatuses,
	loadStatusesSuccess
} = createActionGroup({
	source: 'Status',
	events: {
		'Load Statuses': emptyProps(),
		'Load Statuses Success': props<{ statuses: Status[] }>()
	}
});	