import { Component } from '@angular/core';
import { Status, StatusNames, Task } from '../app.type';
import { DataTaskService } from '../core/repository/data-task-service';
import { DataCatStatusService } from '../core/repository/data-cat-status-service';
import { FilterObjectListPipe } from '../core/filter-object-list-pipe';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectAllTasks } from '../core/store/selector/task.selector';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Root } from '../core/components/root/root';
import { selectAllStatuses } from '../core/store/selector/status.selector';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FilterObjectListPipe, MatIconModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List extends Root{

	public statusNumber: number = 0;
	public statuses: Status[] = [];

	public selectedStatus: Status | null = null;
	public allStatusCount: number = 0;

	public tasks: Task[] = [];
	public StatusNames = StatusNames;


	constructor(
		private dataCatStatusService: DataCatStatusService,
		private router: Router,
		private store: Store<{ tasks: Task[] }>,
	) { super(); }

	ngOnInit(): void {
		
		this.store.select(selectAllTasks)
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((tasks: Task[]) => {
			this.tasks = tasks;
			
			this.allStatusCount = this.tasks.length;
		});

		this.store.select(selectAllStatuses)
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((statues: Status[]) => {
				this.statuses = statues;
				this.statusNumber = this.statuses.length;

			} );

	}
	
	public editTask(task: Task): void {
		this.router.navigate(['/edit', task.id]);
	}
	
	public getStatusNumber(statusName: string): number {
		return this.tasks.reduce((count, task) => {
			if(task.status === statusName) {
				count = count + 1;
			}
			return count;
		}, 0);
	}

	public isActiveStatus(name: string): boolean {
		return name === this.selectedStatus?.name;
	}


	public setActiveStatus(status: Status | null): void {
		this.selectedStatus = status;
	}

	
}
