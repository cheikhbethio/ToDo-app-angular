import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Category, CategoryNames, Status, StatusNames } from '../../app.type';

@Injectable({
  providedIn: 'root'
})
export class DataCatStatusService {
	private cats = new BehaviorSubject<Category[]>([
			{ name: CategoryNames.Sante, description: 'All health related tasks', cssClass: 'health-category', icon: 'favorite', color: 'red' },
			{ name: CategoryNames.Travail, description: 'Work and job related tasks', cssClass: 'work-category', icon: 'work', color: 'blue' },
			{ name: CategoryNames.Etude, description: 'Study and learning tasks', cssClass: 'study-category', icon: 'school', color: 'green' }
		])
	public cats$ = this.cats.asObservable();

	private statuses = new BehaviorSubject<{ name: StatusNames, description: string }[]>([
				{ name: StatusNames.ToDo, description: 'Tasks that need to be done' },
				{ name: StatusNames.InProgress, description: 'Tasks that are currently being worked on' },
				{ name: StatusNames.Done, description: 'Tasks that have been completed' }
	]);
	
	public statuses$ = this.statuses.asObservable();

	getCategories(): Category[] {
		return this.cats.getValue();
	}

	getStatuses(): Status[] {
		return this.statuses.getValue();
	}

}
