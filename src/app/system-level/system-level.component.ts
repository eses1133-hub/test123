import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-system-level',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './system-level.component.html',
  styleUrl: './system-level.component.scss'
})
export class SystemLevelComponent {
  //等級練習
  level:number=1;
  attack:number=10;
  defence:number=10;
  inputLevel!:number;
  //升級
  levelUp(level:number){
    this.level++;
    this.attack*=3;
    this.defence*=2;
  }
  //降級
  levelDown(level:number){
    if(this.level>1){
      this.level--;
      this.attack/=3;
      this.defence/=2;
    }else{
      alert("等級不得小於1!");
    }
  }
  //修改等級
  setLevel(level:number){
    if(this.inputLevel<1){
      alert("等級不得小於1!");
    }else{
      this.level = this.inputLevel;
      this.attack = 10*Math.pow(3,this.inputLevel-1);
      this.defence = 10*Math.pow(2,this.inputLevel-1);
    }
  }
  //重置
  reset(){
    this.level = 1;
    this.attack = 10;
    this.defence = 10;
  }

}
