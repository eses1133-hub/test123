import { Component } from '@angular/core';

@Component({
  selector: 'app-script0109',
  imports: [],
  templateUrl: './script0109.component.html',
  styleUrl: './script0109.component.scss'
})
export class Script0109Component {

  userArray = [
    {
      userName: '玩家A',
      lev: 10,
      props: [
        {
          propsName: '蘑菇',
          amount: 5
        },
        {
          propsName: '金幣',
          amount: 15
        }
      ]
    },
    {
      userName: '玩家B',
      lev: 15,
      props: [
        {
          propsName: '龜殼',
          amount: 1
        },
        {
          propsName: '砲彈',
          amount: 15
        }
      ]
    }
  ];




  //HTML for迴圈
  // arrayData:Array<number>=[1,2,3];
  // arrayData2=[
  //   {id:1, name: 'a'},
  //   {id:2, name: 'b'}
  // ];
  // arrayData3=[
  //   {
  //     id:1,
  //     name:'a',
  //     userData:[
  //       {userId:1}
  //     ]
  //   },
  //   {
  //     id:2,
  //     name:'b',
  //     userData:[
  //       {userId:2}
  //     ]
  //   },
  //   {
  //     id:3,
  //     name:'c',
  //     userData:[
  //       {userId:3}
  //     ]
  //   }
  // ]
  // ngOnInit(): void {
  //   for(let data of this.arrayData3){
  //     for(let i of data.userData){
  //       console.log(i.userId);
  //     }
  //   }

  // }
}
