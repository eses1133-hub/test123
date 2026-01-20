import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ExampleService } from '../@service/example.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-add',
  imports: [FormsModule],
  templateUrl: './to-do-add.component.html',
  styleUrl: './to-do-add.component.scss'
})
export class ToDoAddComponent {

  constructor(
    private router:Router,
    private exampleService:ExampleService
  ){}
  inputNewItem! :string;


  addItem(){
    this.exampleService.inputNewItem.push({ id: this.inputNewItem , state: 'incomplete', startDate: '2026/1/12, 14:15'});
    this.router.navigateByUrl("/to-do-list");
  }
}
