import { Router, RouterLink } from '@angular/router';
import { ExampleService } from './../@service/example.service';
import { Component, Input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-second',
  imports: [RouterLink,FormsModule],
  templateUrl: './second.component.html',
  styleUrl: './second.component.scss'
})
export class SecondComponent {
  // 頁面資料傳遞
  // constructor(
  //   //Service練習:01/09
  //   private router:Router,
  //   private exampleService:ExampleService
  // ){}
  // userName!: string;
  // userEmail!: string;
  // userAge!: number;
  // ngOnInit(): void {
    // console.log(this.exampleService.sendData);
    // this.userName=this.exampleService.userName;
    // this.userEmail=this.exampleService.userEmail;
    // this.userAge=this.exampleService.userAge;
  // }

  // @Input() 告訴系統這個全域變數"可能"會是外面傳遞進來的資料
  @Input() userName!:string;
  @Input() userEmail!:string;
  @Input() userAge!:number;
  //@Input是屬性繫節[]

  // 讓全域變數outputEmit 等於output的函式 並且要丟出去的內容格是為string
  //@Output是事件繫節()
  // outputEmit = output<string>();
  inputName !:string;
  inputEmail !:string;
  inputAge !:string;
  //方法一:建立3個output
  // outputName = output<string>();
  // outputEmail = output<string>();
  // outputAge = output<string>();
  //方法二:用Json的格式做儲存
  outputEmit = output<any>();

  sendData(){
    // 觸發outputEmit這個函式中的Emit函式並且()內要寫你要丟出去的內容
    // this.outputEmit.emit(this.inputName+","+this.inputEmail+","+this.inputAge);
  //方法一:建立3個output
    // this.outputName.emit(this.inputName);
    // this.outputEmail.emit(this.inputEmail);
    // this.outputAge.emit(this.inputAge);
  //方法二:用Json的格式做儲存
    this.outputEmit.emit({
      userName: this.inputName,
      userEmail: this.inputEmail,
      userAge: this.inputAge});
  }

}
