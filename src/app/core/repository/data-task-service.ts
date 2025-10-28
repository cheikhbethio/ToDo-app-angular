import { Injectable } from '@angular/core';
import { CategoryNames, StatusNames, Task } from '../../app.type';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataTaskService {
	private tasks: Task[] = [
				{ id: '1', title: 'Task 1', description: 'Description for Task 1', category: CategoryNames.Sante, status: StatusNames.ToDo },
				{ id: '2', title: 'Task 2', description: 'Description for Task 2', category: CategoryNames.Travail, status: StatusNames.InProgress },
				{ id: '3', title: 'Task 3', description: 'Description for Task 3', category: CategoryNames.Etude, status: StatusNames.Done }
		];

	getTasks(): Observable<Task[]> {
		return of(this.tasks);
	}

}
