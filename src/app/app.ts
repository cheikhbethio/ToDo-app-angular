import { Component, DestroyRef, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { Category, Status, Task } from './app.type';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { DataCatStatusService } from './core/repository/data-cat-status-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Root } from './core/components/root/root';
import { loadTasks } from './core/store/actions/task.action';
import { Store } from '@ngrx/store';
import { selectAllTasks } from './core/store/selector/task.selector';
import { selectAllCategories } from './core/store/selector/cat.selector';
import { loadCategories } from './core/store/actions/cat.action';
import { loadStatuses } from './core/store/actions/status.action';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App extends Root {
	protected readonly title = signal('TODO App');

	public categories: Category[] = [];
	public selectedCategory: Category | null = null;
	public tasks: Task[] = [];

	constructor(
		private router: Router,
		private store: Store<{ tasks: Task[] }>,
	) {
		super()
	}

	ngOnInit(): void {
		this.store.dispatch(loadTasks());
		this.store.dispatch(loadCategories());
		this.store.dispatch(loadStatuses());

		this.store.select(selectAllCategories)
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((categories: Category[]) => {
				this.categories = categories;
			});

		
		this.store.select(selectAllTasks)
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((tasks: Task[]) => {
				this.tasks = tasks;
			});
	}

	public filterByStatus(statusName: string): Task[] {
		return this.tasks.filter(task => task.status === statusName);
	}
	
	public getTaskNumberInCategory(cat: Category): number {
			return this.tasks.reduce((count, task) => {
				if(task.category === cat.name) {
					count = count + 1;
				}
				return count;
			}, 0);
	}
	
	public goToFactory(): void {
		this.router.navigate(['/create-task']);
	}

	public goToTasks(): void {
		this.router.navigate(['']);
	}

}
