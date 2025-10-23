import { Component } from '@angular/core';
import { Status, StatusNames, Task } from '../app.type';
import { DataTaskService } from '../core/store/data-task-service';
import { DataCatStatusService } from '../core/store/data-cat-status-service';
import { FilterObjectListPipe } from '../core/filter-object-list-pipe';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FilterObjectListPipe, MatIconModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {

	public statusNumber: number = 0;
	public statuses: Status[] = [];

	public selectedStatus: Status | null = null;
	public allStatusCount: number = 0;

	public tasks: Task[] = [];
	public StatusNames = StatusNames;


	constructor(
		private dataTaskService: DataTaskService,
		private dataCatStatusService: DataCatStatusService,
		private router: Router
	) { }

	ngOnInit(): void {
		this.dataCatStatusService.statuses$.subscribe((statuses: Status[]) => {
			this.statuses = statuses;
			this.statusNumber = this.statuses.length;
		});

		this.dataTaskService.tasks$.subscribe((tasks: Task[]) => {
			this.tasks = tasks;
		});


		this.dataTaskService.tasks$.subscribe((tasks: Task[]) => {
			this.tasks = tasks;
			
			this.allStatusCount = this.tasks.length;
		});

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
