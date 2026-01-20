import { ExampleService } from './../@service/example.service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { SecondComponent } from '../second/second.component';

@Component({
  selector: 'app-first',
  imports: [RouterOutlet,FormsModule,SecondComponent],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {

  outputName!:string;
  outputEmail!:string;
  outputAge!:string;
  //Output
  test(event:any){
    this.outputName=event.userName;
    this.outputEmail=event.userEmail;
    this.outputAge=event.userAge;
    // alert(event);
  }

  // inputData!: string;
  constructor(
    //Router練習:01/08
    private activatedRoute: ActivatedRoute,
    //Service練習:01/09
    private router:Router,
    private exampleService:ExampleService
  ){}



  //Service練習:01/09
  // 用來傳遞資料跟切換頁面
  // 儲存資料為 切換頁面之前
  inputName!: string;
  inputEmail!: string;
  inputAge!: number;
  // sendData(){
  //   this.exampleService.userName=this.userName;
  //   this.exampleService.userEmail=this.userEmail;
  //   this.exampleService.userAge=this.userAge;

  //   this.router.navigateByUrl('practiceRouter/second');
  // }


  // Router練習:01/08
  ngOnInit(): void {
    //網址帶值 方法一: 改Router
    // let str = this.activatedRoute.snapshot.paramMap.get('id');
    //網址帶值 方法二: 直接 => ? 名稱 = 值
    let str = this.activatedRoute.snapshot.queryParamMap.get('id');
    console.log(str);
  }

}
