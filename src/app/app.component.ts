import { HttpClientService } from './@service/http-client.service';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ToDoListComponent } from './to-do-list/to-do-list.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ToDoListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'scriptProject';


  // 要使用Router套件，所以要先宣告一個建構式constructor
  // constructor(private 自己要取名的變數名稱:套件名稱)
  constructor(
    private router: Router,
    private httpClientService:HttpClientService
  ){}

  ngOnInit(): void {
    // 中央氣象署資訊平台 API授權碼:CWA-FAA01482-2F65-49A0-850C-2A15481797C1
    // 呼叫Api的時候因為系統不會等待Api回應再繼續執行
    // 所以必須使用到訂閱(subscribe)來等Api回應給你的內容
    // (res) res是自己取名的區域變數 用來Api回應給你的內容
    // this.httpClientService.getApi("https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-FAA01482-2F65-49A0-850C-2A15481797C1")
    //   .subscribe((res) => {
    //     console.log(res);
    //   });
    // this.httpClientService.postApi("https://api.freeapi.app/api/v1/kitchen-sink/http-methods/post", { name :"Allen"})
    //   .subscribe((res) => {
    //     console.log(res);
    //   });
  }

  // changePage(){
  //   this.router.navigate(['/first']);
  //   // this.router.navigateByUrl('/first');
  // }

  //起始頁
  changeMain(){
    this.router.navigate(['/']);
  }
  //前往問卷系統
  goQuestionaire(){
    this.router.navigate(['/questionaire']);
  }
}


