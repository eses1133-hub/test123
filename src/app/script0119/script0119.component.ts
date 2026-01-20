import { LoadingService } from './../@service/loading.service';
import { Component,inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../@dialog/dialog/dialog.component';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-script0119',
  imports: [RouterOutlet,FormsModule,MatProgressSpinnerModule],
  templateUrl: './script0119.component.html',
  styleUrl: './script0119.component.scss'
})
export class Script0119Component {
  constructor (private loadingService: LoadingService,
    private router:Router
  ){}
  test!:string;
  loading2 : boolean = false;

  ngOnInit(): void {
    //訂閱練習
    this.router.navigate(['/script0119/script0116']);
    this.loadingService._loading$.subscribe((res) => {
      console.log(res);
      this.test=res;
    });
    //開啟loading
    this.loadingService._loading2$.subscribe((res) => {
      console.log(res);
      this.loading2=res;
    });
  //   //設定時間後觸發
  //   setTimeout(() => {
  //   console.log("setTimeout");
  //   }, 3000);

  }
  showLoading(){
    this.loadingService.show();
  }

  // //觸發dialog
  // readonly dialog = inject(MatDialog);

  //  //開啟dialog 觸發dialog事件
  // showDialog(){
  //   // 開一個變數dialog用來存放你開啟的那個dialog
  //   let dialogRef = this.dialog.open(DialogComponent,{
  //     data: 'Eric',
  //     width: '300px',
  //     height: '300px'
  //   });
  //   // 去偵測dialogRef這個dialog甚麼時候關閉
  //   dialogRef.afterClosed().subscribe((res) =>{
  //     //如果傳遞出來的資料有值，才進入if執行動作
  //     if(res){
  //       console.log(res);
  //     }

  //   })
  // }
}
