import { Component, Input, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExampleService } from './../@service/example.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WeatherApi } from '../@interface/weather-api';

@Component({
  selector: 'app-weather-detail',
  imports: [FormsModule, CommonModule],
  templateUrl: './weather-detail.component.html',
  styleUrl: './weather-detail.component.scss'
})
export class WeatherDetailComponent {
 constructor(
    private exampleService:ExampleService,
    private router: Router
  ){}
  @Input() dataInfo!:Array<any>;
  @Input() selectedConent!:string;
  @Input() elemants!:Array<any>;
  @Input() timeInterval!:string;

  ngOnInit(): void {
    // if (!this.exampleService.dataInfo) this.router.navigateByUrl('weather-data');
    // this.dataInfo=this.exampleService.dataInfo;
    // this.selectedConent=this.exampleService.selectedConent;
    // this.dataInfo=this.dataInfo.filter(item=>{
    //   return  item.Datatime.includes(this.timeInterval);
    // })
    console.log(this.timeInterval);
    console.log(this.dataInfo);
    console.log(this.selectedConent);
    // console.log(this.dataInfo.Time[0].ElementValue[0].Temperature);
  }


}
