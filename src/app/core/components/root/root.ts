import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
	templateUrl: './root.html',
	standalone: true
})
export class Root {
	protected readonly destroyRef: DestroyRef = inject(DestroyRef);
}
