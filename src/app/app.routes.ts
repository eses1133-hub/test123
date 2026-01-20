import { Routes } from '@angular/router';
import { FirstComponent } from './first/first.component';
import { SecondComponent } from './second/second.component';
import { ChildAComponent } from './child-a/child-a.component';
import { ResumeComponent } from './resume/resume.component';
import { SystemBmiComponent } from './system-bmi/system-bmi.component';
import { SystemLevelComponent } from './system-level/system-level.component';
import { PracticeHtmlComponent } from './practice-html/practice-html.component';
import { PracticeCssComponent } from './practice-css/practice-css.component';
import { PracticeRouterComponent } from './practice-router/practice-router.component';
import { Script0109Component } from './script0109/script0109.component';
import { ToDoListComponent } from './to-do-list/to-do-list.component';
import { ToDoAddComponent } from './to-do-add/to-do-add.component';
import { ToDoDetailComponent } from './to-do-detail/to-do-detail.component';
import { WeatherDataComponent } from './weather-data/weather-data.component';
import { WeatherDetailComponent } from './weather-detail/weather-detail.component';
import { Script0114Component } from './script0114/script0114.component';
import { Script0115Component } from './script0115/script0115.component';
import { Script0116Component } from './script0116/script0116.component';
import { Script0119Component } from './script0119/script0119.component';
import { QuestionaireComponent } from './questionaire/questionaire.component';
import { Script0120Component } from './script0120/script0120.component';

// http://localhost:4200/first
export const routes: Routes = [
  // path設定url的網址 component設定哪個網址的內容
  // 嵌套路由 (children)
  { path: "practiceHtml", component: PracticeHtmlComponent,},
  { path: "practiceCss", component: PracticeCssComponent,},
  { path: "practiceRouter", component: PracticeRouterComponent,
    children: [
      { path: "first", component: FirstComponent,
        children:[
           { path: "child-a", component: ChildAComponent }
        ]
      },
      {
        path: "second", component: SecondComponent
      }
    ]
  },
  { path: "resume", component: ResumeComponent,},
  { path: "bmi", component: SystemBmiComponent,},
  { path: "levelSystem", component: SystemLevelComponent,},
  { path: "script0109", component: Script0109Component},
  { path: "to-do-list", component: ToDoListComponent},
  { path: "to-do-add", component: ToDoAddComponent },
  { path: "to-do-detail", component: ToDoDetailComponent },
  { path: "weather-data", component: WeatherDataComponent ,
    children: [
      { path: "weather-detail", component: WeatherDetailComponent, }
    ]
  },
  { path: "script0114", component: Script0114Component},
  { path: "script0115", component: Script0115Component,
    children: [
      { path: "script0116", component: Script0116Component},
      { path: "script0114", component: Script0114Component},
      { path: "script0109", component: Script0109Component},
    ]
  },
  { path: "script0116", component: Script0116Component},
  { path: "script0119", component: Script0119Component,
    children: [
      { path: "script0116", component: Script0116Component, }
    ]
  },
  { path: "questionaire", component: QuestionaireComponent},
  { path: "script0120", component: Script0120Component}
  // { path: "questionaire", component: QuestionaireComponent,},
  // { path: "first", component: FirstComponent,},
  // { path: "first", component: FirstComponent,
  //   children: [
  //     { path: "child-a", component: ChildAComponent }
  //   ]
  // },
  // { path: "second", component: SecondComponent }
  // 重新導向設定 path是去設定條件 redirectTo是設定符合條件你要導向哪個網址
  // pathMatch是設定網址是要完全符合條件(full)還是開頭符合(prefix)
  // 使用情境ex:可能頁面要上線，但還有頁面未完成
  // { path: "abc", redirectTo: "/first", pathMatch: "full" }
  // path如果是** 是用來設定錯誤畫面的 component也是設定要呈現甚麼內容
  // 要記得如果要設定錯誤畫面要放在路由的最底下
  // { path: "**", component: SecondComponent}
];
