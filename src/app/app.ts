import { Component, DestroyRef, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { Category, Status, Task } from './app.type';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DataTaskService } from './core/store/data-task-service';
import { DataCatStatusService } from './core/store/data-cat-status-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Root } from './core/components/root/root';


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
		private dataCatStatusService: DataCatStatusService,
		private dataTaskService: DataTaskService,
		private router: Router,
	) {
		super()
	}

	ngOnInit(): void {

		this.dataCatStatusService.cats$
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((categories: Category[]) => {
			this.categories = categories;
		});


		this.dataTaskService.tasks$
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

	public isActiveCategory(name: string): boolean {
		return name === this.selectedCategory?.name;
	}

	public setActiveCategory(category: Category | null): void {
		this.selectedCategory = category;
	}


}
