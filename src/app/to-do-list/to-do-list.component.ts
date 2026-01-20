import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { ExampleService } from '../@service/example.service';

@Component({
  selector: 'app-to-do-list',
  imports: [RouterLink],
  templateUrl: './to-do-list.component.html',
  styleUrl: './to-do-list.component.scss'
})
export class ToDoListComponent {
  constructor(
    private router:Router,
    private exampleService:ExampleService
  ){}

  toDoItem: Array<any>=[];
  // item!:string;

  ngOnInit(): void {
    this.toDoItem = this.exampleService.inputNewItem;

  }

  addItem(){
    this.router.navigateByUrl("/to-do-add");
  }

  editItem(){
    // this.exampleService.editItem({});
    this.router.navigateByUrl("/to-do-detail");
  }
}
