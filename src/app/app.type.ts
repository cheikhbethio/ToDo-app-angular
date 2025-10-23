export interface Category {
	name: CategoryNames;
	description: string;
	cssClass: string;
	icon: string;
	color: string;
}


export interface Status {
	name: string;
	description: string;
};


export enum CategoryNames {
	Sante = 'Santé',
	Travail = 'Travail',
	Etude = 'Étude'
}

export enum StatusNames {
	ToDo = 'To Do',
	InProgress = 'In Progress',
	Done = 'Done'
}

export interface Task {
	id: string;
	title: string;
	description: string;
	category: CategoryNames;
	status: StatusNames;
}