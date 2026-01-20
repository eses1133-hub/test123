import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-practice-router',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive],
  templateUrl: './practice-router.component.html',
  styleUrl: './practice-router.component.scss'
})
export class PracticeRouterComponent {

  // 要使用Router套件，所以要先宣告一個建構式constructor
  // constructor(private 自己要取名的變數名稱:套件名稱)
  constructor(private router: Router){}

  // changePage(){
  //   this.router.navigate(['/first']);
  //   // this.router.navigateByUrl('/first');
  // }
  //起始頁
  changeMain(){
    this.router.navigate(['/practiceRouter']);
  }
  //FirstPage
  changeFirstPage(){
    this.router.navigate(['/practiceRouter/first']);
  }
  //SecondPage
  changeSecondPage(){
    this.router.navigate(['/practiceRouter/second']);
  }
  //ChildPage
  changeChildPage(){
    this.router.navigate(['/practiceRouter/first/child-a']);
  }


}
