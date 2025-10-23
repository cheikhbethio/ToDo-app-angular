import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-error-display',
  imports: [CommonModule],
  templateUrl: './error-display.html',
	styleUrl: './error-display.scss',
	standalone: true
})
export class ErrorDisplay {
	@Input() errorMessage: string | null = null;

}
