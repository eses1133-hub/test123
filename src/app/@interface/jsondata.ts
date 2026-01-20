//需加export才能供其他頁面使用
export interface Userdata {
  // name:string,
  // age?:number,
  // getName():string //class後方+implements Jsondata，就須將所有資料列在欲設定的class中
  userName:string,
  lev:number,
  props:Array<Props>
}

export interface Props{
  propsName:string,
  amount:number
}
