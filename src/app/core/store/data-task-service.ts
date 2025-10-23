import { Injectable } from '@angular/core';
import { CategoryNames, StatusNames, Task } from '../../app.type';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataTaskService {
	private tasks: BehaviorSubject<Task[]> = new BehaviorSubject<Task[]>([
				{ id: '1', title: 'Task 1', description: 'Description for Task 1', category: CategoryNames.Sante, status: StatusNames.ToDo },
				{ id: '2', title: 'Task 2', description: 'Description for Task 2', category: CategoryNames.Travail, status: StatusNames.InProgress },
				{ id: '3', title: 'Task 3', description: 'Description for Task 3', category: CategoryNames.Etude, status: StatusNames.Done }
			]);
	public tasks$ = this.tasks.asObservable();

	getTaskAllTasksNumber(): number {
		return this.tasks.getValue().length;
	}
	getTaskById(id: string): Task | undefined {
		return this.tasks.getValue().find(task => task.id === id);
	}

	getTasks(): Task[] {
		return this.tasks.getValue();
	}

	setTasks(tasks: Task[]): void {
		this.tasks.next(tasks);
	}

	addTask(task: Task): void {
		const currentTasks = this.tasks.getValue();
		this.tasks.next([...currentTasks, task]);
	}

	updateTask(updatedTask: Task): void {
		const currentTasks = this.tasks.getValue();
		const index = currentTasks.findIndex(task => task.id === updatedTask.id);
		if (index !== -1) {
			currentTasks[index] = updatedTask;
			this.tasks.next([...currentTasks]);
		}
	}

	deleteTask(taskId: string): void {
		const currentTasks = this.tasks.getValue();
		const updatedTasks = currentTasks.filter(task => task.id !== taskId);
		this.tasks.next(updatedTasks);
	}

}
