import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryNames, StatusNames } from '../../app.type';
import { CommonModule } from '@angular/common';
import { ErrorDisplay } from '../../core/components/error-display/error-display';
import { DataTaskService } from '../../core/store/data-task-service';
import { Router } from '@angular/router';
import { Root } from '../../core/components/root/root';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [
    CommonModule,
		ReactiveFormsModule,
		ErrorDisplay
	],
  templateUrl: './form.html',
  styleUrl: './form.scss'
})
export class Form extends Root implements OnInit  {
	public taskForm!: FormGroup;
	public categoryNames = [CategoryNames.Sante, CategoryNames.Travail, CategoryNames.Etude];

	constructor(private dataTaskService: DataTaskService, private router: Router) {
		super();
	}

  ngOnInit(): void {
		this.taskForm = new FormGroup({
			id: new FormControl<string>(crypto.randomUUID()),
			title: new FormControl<string>('', [Validators.required, Validators.minLength(3)]),
			description: new FormControl<string>('', [Validators.required, Validators.minLength(3)]),
			category: new FormControl<CategoryNames | null>(null, [Validators.required]),
			status: new FormControl<StatusNames>(StatusNames.ToDo)
		});
	}

	public isInvalidFormControl(controlName: string): boolean {
		const control = this.taskForm.get(controlName);
		return !!(control && control.invalid && (control.dirty || control.touched));
	}
	
	public onSubmit(): void {
		this.dataTaskService.addTask(this.taskForm.value);
		this.taskForm.reset();
		this.router.navigate(['/']);
	}
}
