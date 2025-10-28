import { Category, Status, Task } from "../../app.type";

export interface State {
	tasks: Task[];
	categories: Category[];
	statuses: Status[];
}