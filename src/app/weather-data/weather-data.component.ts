import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HttpClientService } from '../@service/http-client.service';
import { FormsModule } from '@angular/forms';
import { ExampleService } from '../@service/example.service';
import { WeatherDetailComponent } from '../weather-detail/weather-detail.component';
import { WeatherApi } from '../@interface/weather-api';


@Component({
  selector: 'app-weather-data',
  imports: [RouterOutlet, FormsModule, WeatherDetailComponent],
  templateUrl: './weather-data.component.html',
  styleUrl: './weather-data.component.scss'
})
export class WeatherDataComponent {
  constructor(
    private router: Router,
    private httpClientService:HttpClientService,
    private exampleService:ExampleService
  ){}
  citiesList:Array<any>=[
    {
      cityName:'台中市',
      cityId:'F-D0047-073'
    },
    {
      cityName:'南投縣',
      cityId:'F-D0047-021'
    },
    {
      cityName:'彰化縣',
      cityId:'F-D0047-017'
    },
    {
      cityName:'雲林縣',
      cityId:'F-D0047-025'
    },
    {
      cityName:'嘉義縣',
      cityId:'F-D0047-029'
    },
    {
      cityName:'嘉義市',
      cityId:'F-D0047-017'
    },
    {
      cityName:'台南市',
      cityId:'F-D0047-077'
    },
    {
      cityName:'高雄市',
      cityId:'F-D0047-065'
    },
    {
      cityName:'屏東縣',
      cityId:'F-D0047-033'
    },
    {
      cityName:'屏東縣',
      cityId:'F-D0047-033'
    }
  ];

  wholeData!:WeatherApi;
  city!:string;
  areas!:Array<any>;
  elemants!:Array<any>;
  selectedArea!:string;
  selectedConent!:string;
  dataTime!:Array<any> ;
  areaIndex!:number;
  contentIndex!:number;
  timeInterval:Array<string>=[];
  time!:string;
  originDataTime!:Array<any> ;
  filteredDataTime!:Array<any> ;

  locations! :Array<any> ;
  ngOnInit(): void {
    this.getWeather();

    // this.httpClientService.getApi("https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-FAA01482-2F65-49A0-850C-2A15481797C1")
    // .subscribe((res:any) => {
    //   this.wholeData = res;
    //   this.city = this.wholeData.records.Locations[0].LocationsName;
    //   this.areas = this.wholeData.records.Locations[0].Location;
    //   this.selectedArea = this.wholeData.records.Locations[0].Location[0].LocationName;
    //   this.elemants = this.wholeData.records.Locations[0].Location[0].WeatherElement;
    //   this.selectedConent = this.wholeData.records.Locations[0].Location[0].WeatherElement[0].ElementName;
    //   this.dataTime = this.wholeData.records.Locations[0].Location[0].WeatherElement[0].Time;
    //   this.originDataTime = this.dataTime;
    //   this.areaIndex=0;
    //   this.contentIndex=0;
    //   for(let date of this.dataTime){
    //     if(this.timeInterval.length==0){
    //       this.timeInterval.push(date.DataTime.slice(0,10));
    //     }else if(this.timeInterval.indexOf(date.DataTime.slice(0,10))==-1){
    //       this.timeInterval.push(date.DataTime.slice(0,10));
    //     }
    //   }
    //   // console.log( this.timeInterval);
    //   // console.log(this.areas);
    // });

  }

  selectArea(area:any,index:number){
    this.selectedArea=area;
    this.areaIndex=index;
    this.elemants = this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement;
    this.dataTime = this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement[this.contentIndex].Time;
    this.originDataTime = this.dataTime;
    this.time="";

    console.log(this.wholeData.records.Locations[0].Location[this.areaIndex]);
    console.log(this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement[this.contentIndex]);
    console.log(this.dataTime);

  }

  selectContent(content:any,index:number){
    this.selectedConent=content;
    this.elemants = this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement;
    this.dataTime = this.elemants[index].Time;
    this.originDataTime = this.dataTime;
    this.contentIndex=index;
    this.timeInterval=[];
    for(let date of this.dataTime){
      if(this.selectedConent == "溫度" || this.selectedConent == "露點溫度" || this.selectedConent == "相對濕度" ||
        this.selectedConent == "體感溫度" || this.selectedConent == "舒適度指數" || this.selectedConent == "風速" ||
        this.selectedConent == "風向")
      {
        if(this.timeInterval.length==0){
          this.timeInterval.push(date.DataTime.slice(0,10));
        }else if(this.timeInterval.indexOf(date.DataTime.slice(0,10))==-1){
          this.timeInterval.push(date.DataTime.slice(0,10));
        }
      }else if(this.selectedConent=="3小時降雨機率" || this.selectedConent=="天氣現象" || this.selectedConent=="天氣預報綜合描述")
      {
        if(this.timeInterval.length==0){
          this.timeInterval.push(date.StartTime.slice(0,10));
        }else if(this.timeInterval.indexOf(date.StartTime.slice(0,10))==-1){
          this.timeInterval.push(date.StartTime.slice(0,10));
        }
      }
    }
    console.log(this.wholeData.records.Locations[0].Location[this.areaIndex]);
    console.log(this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement[this.contentIndex]);
    console.log(this.dataTime);
    this.time="";
    // console.log(this.time);
    // this.selectTime();
  }

  selectTime(){
    this.elemants = this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement;
    this.dataTime = this.elemants[this.contentIndex].Time;
    this.originDataTime = this.dataTime;
    // console.log(this.originDataTime);
    if (!this.time) return;

    // DataTime
    if (this.originDataTime[0].DataTime) {
      this.dataTime = this.originDataTime.filter(item =>
        item.DataTime.indexOf(this.time)>=0
      );
    }
    else {  //StartTime
      this.dataTime = this.originDataTime.filter(item =>
        item.StartTime.indexOf(this.time)>=0
      );
    }
    // console.log(this.dataTime);
    // console.log(this.wholeData.records.Locations[0].Location[this.areaIndex]);
    // console.log(this.wholeData.records.Locations[0].Location[this.areaIndex].WeatherElement[this.contentIndex]);
  }

  getWeather(city:string="高雄市"){
    // 'allen' + this.selectContent + 'eric' == `allen${this.selectContent}eric`
    let cityId!:string;
    for(let item of this.citiesList){
      if(city == item.cityName){
        cityId = item.cityId;
      }
    }
    console.log(cityId);
    this.httpClientService.getApi(`https://opendata.cwa.gov.tw/api/v1/rest/datastore/${cityId}?Authorization=CWA-FAA01482-2F65-49A0-850C-2A15481797C1`)
    // this.httpClientService.getApi("https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-FAA01482-2F65-49A0-850C-2A15481797C1")
    .subscribe((res:any) => {
      this.wholeData = res;
      this.city = this.wholeData.records.Locations[0].LocationsName;
      this.areas = this.wholeData.records.Locations[0].Location;
      this.selectedArea = this.wholeData.records.Locations[0].Location[0].LocationName;
      this.elemants = this.wholeData.records.Locations[0].Location[0].WeatherElement;
      this.selectedConent = this.wholeData.records.Locations[0].Location[0].WeatherElement[0].ElementName;
      this.dataTime = this.wholeData.records.Locations[0].Location[0].WeatherElement[0].Time;
      this.originDataTime = this.dataTime;
      this.areaIndex=0;
      this.contentIndex=0;
      for(let date of this.dataTime){
        if(this.timeInterval.length==0){
          this.timeInterval.push(date.DataTime.slice(0,10));
        }else if(this.timeInterval.indexOf(date.DataTime.slice(0,10))==-1){
          this.timeInterval.push(date.DataTime.slice(0,10));
        }
      }
      console.log(res);
    });
  }

}

