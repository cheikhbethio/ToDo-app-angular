import { Routes } from '@angular/router';
import { List } from './list/list';
import { Form } from './factory/form/form';
import { Edit } from './factory/edit/edit';

export const routes: Routes = [
	{ path: '', component: List },
	{ path: 'create-task', component: Form },
	{ path: 'edit/:id', component: Edit },
	{ path: '**', redirectTo: '' }
];
