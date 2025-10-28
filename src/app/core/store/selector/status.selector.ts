import { createFeatureSelector, createSelector } from "@ngrx/store";
import { StatusState } from "../reducers/status.reducers";




export const selectStatusState = createFeatureSelector<StatusState>('statuses');

export const selectAllStatuses = createSelector(
	selectStatusState,
	(state: StatusState) => state.statuses
)