import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterObjectList',
  standalone: true,
  pure: true, // ne recalculera que quand la valeur ou la liste change
})
export class FilterObjectListPipe implements PipeTransform {

  transform<T>(items: T[], search: string | undefined, keys?: (keyof T)[]): T[] {
    if (!items) return [];
    if (!search) return items;

    const lower = search.toLowerCase();

    return items.filter(item => {
      if (!keys || keys.length === 0) {
        return Object.values(item as Record<string, unknown>).some(value =>
          String(value).toLowerCase().includes(lower)
        );
      } else {
        return keys.some(key => String(item[key]).toLowerCase().includes(lower));
      }
    });
  }

}
