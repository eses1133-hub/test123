import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-system-bmi',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './system-bmi.component.html',
  styleUrl: './system-bmi.component.scss'
})
export class SystemBmiComponent {
  //BMI練習
  inputWeight!:number;
  inputHeight!:number;
  resultBmi! : string ;
  colorBmi! :string;
  calculateBmi(inputWeight:number, inputHeight:number){
    let bmi = Math.round(inputWeight/(inputHeight*inputHeight/10000)*100)/100;
    if(bmi<18.5 ){
      this.resultBmi = 'BMI為'+ bmi +'，為過輕體重。';
      this.colorBmi = "background-color:rgb(161, 160, 160)";
    }else if(bmi>=18.5 && bmi <24){
      this.resultBmi = 'BMI為'+ bmi +'，為標準體重。';
      this.colorBmi = "background-color:rgb(137, 129, 245)";
    }else if(bmi>=24 && bmi <27){
      this.resultBmi = 'BMI為'+ bmi +'，為過重體重。';
      this.colorBmi = "background-color:rgba(251, 248, 66, 1)";
    }else if(bmi >=27){
      this.resultBmi = 'BMI為'+ bmi +'，為肥胖體重。';
      this.colorBmi = "background-color:rgba(250, 109, 109, 1)";
    }
    return this.resultBmi;
  }
}
