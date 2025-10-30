import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CategoryNames, StatusNames, Task } from '../../app.type';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DialogConfirmation } from '../../core/components/dialogs/dialog-confirmation/dialog-confirmation';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Root } from '../../core/components/root/root';
import { Store } from '@ngrx/store';
import { deleteTask, updateTask } from '../../core/store/actions/task.action';
import { selectTaskById } from '../../core/store/reducers/task.reducers';

@Component({
	selector: 'app-edit',
	standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
  ],
  templateUrl: './edit.html',
  styleUrl: './edit.scss'
})
export class Edit extends Root implements OnInit {
  public taskForm!: FormGroup;
	public categoryNames = [CategoryNames.Sante, CategoryNames.Travail, CategoryNames.Etude];

	constructor(
		private route: ActivatedRoute,
		private router: Router,
		private matDialog: MatDialog,
		private store: Store
	) {
		super();
	}

	ngOnInit(): void {
		const taskId: string = this.route.snapshot.paramMap.get('id') as string;

		this.store.select(selectTaskById(taskId))
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((task: Task | undefined) => {
				if (task) {
					this.taskForm = new FormGroup({
						id: new FormControl<string>(task.id),
						title: new FormControl<string>(task.title, [Validators.required, Validators.minLength(3)]),
						description: new FormControl<string>(task.description, [Validators.required, Validators.minLength(3)]),
						category: new FormControl<CategoryNames | null>(null, [Validators.required]),
						status: new FormControl<StatusNames>(task.status)
					});
					this.taskForm.get('category')?.setValue(CategoryNames.Travail); 
				}
			});

	}
	
	public opendialog(): MatDialogRef<DialogConfirmation, any> {
		return this.matDialog.open(DialogConfirmation, {
			data: {
				title: 'Confirmer la suppression de la tâche',
				message: 'Êtes-vous sûr de vouloir supprimer cette tâche ? Cette action est irréversible.'
			}
		})
		
	}

  public isInvalidFormControl(controlName: string): boolean {
    const control = this.taskForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
	}

	public cancel(): void {
    this.taskForm.reset();
		this.router.navigate(['/tasks']);
	}

	public delete(): void {
		const taskId: string = this.route.snapshot.paramMap.get('id') as string;
		if (taskId) {
			this.opendialog().afterClosed()
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe((confirmed: boolean) => {
				if (confirmed) {
					this.store.dispatch(deleteTask({ id: taskId }));
					this.taskForm.reset();
					this.router.navigate(['/tasks']);
				}
			});
		}
	}

  public onSubmit(): void {
    if (this.taskForm.valid) {
			const formData = this.taskForm.value;
		
			this.store.dispatch(updateTask({ task: formData }));
			
			this.taskForm.reset();
			this.router.navigate(['/tasks']);
    }
  }
}
