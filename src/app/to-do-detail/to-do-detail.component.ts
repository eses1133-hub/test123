import { Component } from '@angular/core';

@Component({
  selector: 'app-to-do-detail',
  imports: [],
  templateUrl: './to-do-detail.component.html',
  styleUrl: './to-do-detail.component.scss'
})
export class ToDoDetailComponent {
  itemInfo!:Array<any>;
  itemTitle!:string;
  itemState!:string;
  itemStartDate!:string;

}
