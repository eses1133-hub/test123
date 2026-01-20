import { Userdata } from '../@interface/jsondata';
import { RouterOutlet, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientService } from '../@service/http-client.service';
import { WeatherApi } from '../@interface/weather-api';
import {AfterViewInit, ChangeDetectionStrategy, Component, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule, DatePipe, formatDate } from '@angular/common';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';


@Component({
  selector: 'app-script0114',
  providers: [provideNativeDateAdapter()],
  imports: [
            RouterOutlet,
            FormsModule,
            MatTableModule,
            MatPaginatorModule,
            MatIconModule,
            CommonModule,
            DatePipe,
            MatFormFieldModule,
            MatInputModule,
            MatDatepickerModule
          ],
  templateUrl: './script0114.component.html',
  styleUrl: './script0114.component.scss'
})
export class Script0114Component{
  inputData!:string ;


  ngOnInit(): void {
    // let newData = '2026/1/2';   //將資料塞回inputData
    // let d = new DatePipe('en-US').transform(new Date(newData), 'yyyy-MM-dd');
    //方法一 轉成時間格式new Date()
    // let dateData = new Date(newData);
    // this.inputData = dateData.getFullYear() +'-';
    // 日期格式抓月份是從0開始，所以最終結果要加1
    // if((dateData.getMonth()+1)<10){
    //   this.inputData = this.inputData + '0'+ (dateData.getMonth()+1) +'-';
    // }else{
    //   this.inputData = this.inputData + (dateData.getMonth()+1) +'-';
    // }
    // if((dateData.getDate())<10){
    //   this.inputData = this.inputData + '0'+ dateData.getDate();
    // }else{
    //   this.inputData = this.inputData + dateData.getDate();
    // }
    // console.log(dateData.getDate());
    //方法二 用split('/')把資料切開
    // let newddd = newData.split('/')
    // this.inputData = newddd[0] + '-';
    // if(newddd[1].length==1){
    //   this.inputData += '0'+ newddd[1] + '-';
    // }else{
    //   this.inputData += newddd[1] + '-';
    // }
    // if(newddd[2].length==1){
    //   this.inputData += '0'+ newddd[2];
    // }else{
    //   this.inputData += newddd[2];
    // }

    // console.log(this.inputData);
  }

  // constructor(
  //   private httpClientService:HttpClientService
  // ){}

  //mat-table練習
  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol', 'id'];
  // dataSource是mat-table用來存放 並且告訴系統資料的類型(PeriodicElement)
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  //模糊搜尋
  inputKeyup(event:any){
    console.log(this.inputData);
    // console.log((event.target as HTMLInputElement).value);
    let tridyData = [];
    for(let data of ELEMENT_DATA){
      if(data.name.indexOf(this.inputData) != -1){
        tridyData.push(data);
      }
    }
    console.log(tridyData);
    this.dataSource.data= tridyData;
  }


  // test(element:any){
  //   console.log(element);
  // }

  // // 排序練習
  // ELEMENT_DATA = [
  //   { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  //   { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  //   { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  //   { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  //   { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  //   { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
  //   { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  //   { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  //   { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  //   { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  // ];
  // // 建立天氣Interface
  // resTemp!:WeatherApi;

  // ngOnInit(): void {

    // 排序練習
    // this.ELEMENT_DATA.sort((a, b) => {
    //   if(a.weight<b.weight){
    //     return -1;
    //   }
    //   if(a.weight>b.weight){
    //     return 1;
    //   }
    //   return 0;
    // });
    // console.log(this.ELEMENT_DATA);

    // Interface練習
    // this.httpClientService.getApi("https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-FAA01482-2F65-49A0-850C-2A15481797C1")
    // .subscribe((res:any) => {
    //   this.resTemp = res;
    //   console.log(this.resTemp.records.Locations[0]);
    //   // this.elemants = res.records.Locations[0].Location[0].WeatherElement;
    //   // this.dataTime = res.records.Locations[0].Location[0].WeatherElement[0];
    // });
  // }


  // userArray:Array<Userdata>=
  // [
  //   {
  //     userName: '玩家A',
  //     lev: 18,
  //     props:[
  //       {
  //         propsName: '蘑菇',
  //         amount: 5
  //       },
  //       {
  //         propsName: '金幣',
  //         amount: 15
  //       }
  //     ]
  //   }
  // ];

  // ngOnInit(): void {
  //   console.log();
  // }

// Interface新增方法:class後方+implements Jsondata，就須將所有資料列在欲設定的class中
// export class Script0114Component implements Jsondata {
//   name!:string;
//   age!:number;
//   getName():string{
//     return '';
//   }

  // jsonData: Jsondata ={
  //   name:"Allen",   //可為""
  //   age:12          //可為0
  // }

  // ngOnInit(): void {
  //   console.log(this.jsonData.age);

  // }

}

// Interface練習
// interface JsonData{
//   name:string,
//   age?:number
// }

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
  id: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H',id:'1'},
  {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He',id:'1'},
  {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li',id:'1'},
  {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be',id:'1'},
  {position: 5, name: 'Boron', weight: 10.811, symbol: 'B',id:'1'},
  {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C',id:'1'},
  {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N',id:'1'},
  {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O',id:'1'},
  {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F',id:'1'},
  {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne',id:'1'},
  {position: 11, name: 'Sodium', weight: 22.9897, symbol: 'Na',id:'1'},
  {position: 12, name: 'Magnesium', weight: 24.305, symbol: 'Mg',id:'1'},
  {position: 13, name: 'Aluminum', weight: 26.9815, symbol: 'Al',id:'1'},
  {position: 14, name: 'Silicon', weight: 28.0855, symbol: 'Si',id:'1'},
  {position: 15, name: 'Phosphorus', weight: 30.9738, symbol: 'P',id:'1'},
  {position: 16, name: 'Sulfur', weight: 32.065, symbol: 'S',id:'1'},
  {position: 17, name: 'Chlorine', weight: 35.453, symbol: 'Cl',id:'1'},
  {position: 18, name: 'Argon', weight: 39.948, symbol: 'Ar',id:'1'},
  {position: 19, name: 'Potassium', weight: 39.0983, symbol: 'K',id:'1'},
  {position: 20, name: 'Calcium', weight: 40.078, symbol: 'Ca',id:'1'},
];


