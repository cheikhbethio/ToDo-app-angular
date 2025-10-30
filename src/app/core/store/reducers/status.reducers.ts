import { createFeature, createReducer, on } from "@ngrx/store";
import { produce } from "immer";
import { loadStatusesSuccess } from "../actions/status.action";
import { State } from "../type";



export const initialState: StatusState = {
	statuses: []
};

export interface StatusState {
	statuses: State['statuses'];
}

export const statusReducer = createReducer(
	initialState,
	on(loadStatusesSuccess, (state, { statuses }) =>
		produce(state, draft => {
			draft.statuses = statuses;
		})
	),
);

export const {
	name,
	selectStatusesState,
	selectStatuses
} = createFeature({
	name: 'statuses',
	reducer: statusReducer
});