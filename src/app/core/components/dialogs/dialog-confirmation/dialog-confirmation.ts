import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DialogConfirmationData } from './dialog-confirmation.type';

@Component({
  selector: 'app-dialog-confirmation',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './dialog-confirmation.html',
	styleUrl: './dialog-confirmation.scss',
	standalone: true
})
export class DialogConfirmation {

  constructor(
    private dialogRef: MatDialogRef<DialogConfirmation>,
    @Inject(MAT_DIALOG_DATA) public data: DialogConfirmationData
  ) {}

  confirm(result: string) {
    this.dialogRef.close(true);
	}
	
	cancel() {
		this.dialogRef.close(false);
	}

}
