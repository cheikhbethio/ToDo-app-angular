import { Injectable } from '@angular/core';
import { Category, CategoryNames, Status, StatusNames } from '../../app.type';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataCatStatusService {
	private cats :Category[] = [
		{ name: CategoryNames.Sante, description: 'All health related tasks', cssClass: 'health-category', icon: 'favorite', color: 'red' },
		{ name: CategoryNames.Travail, description: 'Work and job related tasks', cssClass: 'work-category', icon: 'work', color: 'blue' },
		{ name: CategoryNames.Etude, description: 'Study and learning tasks', cssClass: 'study-category', icon: 'school', color: 'green' }
	];

	private statuses: Status[] = [
				{ name: StatusNames.ToDo, description: 'Tasks that need to be done' },
				{ name: StatusNames.InProgress, description: 'Tasks that are currently being worked on' },
				{ name: StatusNames.Done, description: 'Tasks that have been completed' }
	];
	

	getCategories(): Observable<Category[]> {
		return of(this.cats);
	}

	getStatuses(): Observable<Status[]> {
		return of(this.statuses);
	}

}
