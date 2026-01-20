import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatTabsModule} from '@angular/material/tabs';
import { RouterLink} from "@angular/router";
import { RouterOutlet } from "@angular/router";
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-script0115',
  imports: [
    RouterLink,
    CommonModule,
    MatTabsModule,
    MatButtonModule,
    RouterOutlet,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './script0115.component.html',
  styleUrl: './script0115.component.scss'
})
export class Script0115Component {

  // 創建圖表:練習
  chartArray = [
    {
      id: '1',
      labels: ['餐費', '交通費', '租金'],
      label: '支出比',
      data: [12000, 3000, 9000],
      backgroundColor: [
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 205, 86)',
      ]
    },
    {
      id: '2',
      labels: ['早餐', '午餐', '晚餐'],
      label: '費用',
      data: [30, 120, 180],
      backgroundColor: [
        '#894343ff',
        '#894374ff',
        '#24c251ff',
      ]
    },
  ];

  //在HTML執行完畢後才執行TS檔
  ngAfterViewInit(): void {

    for(let chart of this.chartArray){
      let ctx = document.getElementById(chart.id) as HTMLCanvasElement;
      // 設定數據
      let data = {
        // x 軸文字
        labels: chart.labels,
        datasets: [
          {
            // 上方分類文字
            label: chart.label,
            // 數據
            data: chart.data,
            // 線與邊框顏色
            backgroundColor: chart.backgroundColor,
            //設定hover時的偏移量，滑鼠移上去表會偏移，方便觀看選種的項目
            hoverOffset: 4,
          },
        ],
      };
      // 創建圖表
      let chart1 = new Chart(ctx, {
        //pie是圓餅圖,doughnut是環狀圖
        type: 'pie',
        data: data
      });


    }
  }

  ngOnInit(): void {
    // 創建圖表
    // 獲取 canvas 元素:藉由抓取畫面上的標籤id，轉換格式
    let ctx = document.getElementById('chart') as HTMLCanvasElement;

    // 設定數據
    let data = {
      // x 軸文字
      labels: ['餐費', '交通費', '租金'],
      datasets: [
        {
          // 上方分類文字
          label: '支出比',
          // 數據
          data: [12000, 3000, 9000],
          // 線與邊框顏色
          backgroundColor: [
            'rgb(255, 99, 132)',
            'rgb(54, 162, 235)',
            'rgb(255, 205, 86)',
          ],
          //設定hover時的偏移量，滑鼠移上去表會偏移，方便觀看選種的項目
          hoverOffset: 4,
        },
      ],
    };

    // 創建圖表
    let chart = new Chart(ctx, {
      //pie是圓餅圖,doughnut是環狀圖
      type: 'pie',
      data: data
    });

  }

  // 下拉式選單:Angular套件款
  // selected = 'option2';

  //下拉式選單:自訂款
  // selectData!:string;

  // selectArray = [
  //   {
  //     name:'Allen',
  //     value:'A'
  //   },
  //   {
  //     name:'Ben',
  //     value:'B'
  //   },
  //   {
  //     name:'Calvin',
  //     value:'C'
  //   },
  // ];


  //新增Tab的頁簽
  // links = ['First', 'Second', 'Third'];
  // activeLink = this.links[0]

  // links = [
  //   {
  //     name:'First',
  //     routerName:'/script0115/script0116'
  //   },{
  //     name:'Second',
  //     routerName:'/script0115/script0114'
  //   },{
  //     name:'Third',
  //     routerName:'/script0115/script0109'
  //   }
  // ];
  // activeLink = this.links[0].name;




  // //動態觸發 ngClass
  // booleanData: boolean = false;

  // changeNgClass(){
  //   this.booleanData = !this.booleanData;
  // }

  // test():string{
  //   if(this.booleanData){
  //     return 'h3Css';
  //   }else{
  //     return 'h3Css2';
  //   }
  // }
}
