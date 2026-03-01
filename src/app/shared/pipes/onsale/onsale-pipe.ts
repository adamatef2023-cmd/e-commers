import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'onsale',
})
export class OnsalePipe implements PipeTransform {

  transform(title:string): unknown {
    return `on sale : ${title}`;
  }

}
