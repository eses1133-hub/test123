import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-questionaire',
  imports: [],
  templateUrl: './questionaire.component.html',
  styleUrl: './questionaire.component.scss'
})
export class QuestionaireComponent {
  user!:string;
  constructor(
    private router: Router
  ){}

  userInfo(user:string){
    this.user=user;

    this.router.navigate(['/questionaire/questionaireList']);
  }
}
