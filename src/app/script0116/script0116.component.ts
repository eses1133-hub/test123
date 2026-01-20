import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoadingService } from '../@service/loading.service';

@Component({
  selector: 'app-script0116',
  imports: [FormsModule],
  templateUrl: './script0116.component.html',
  styleUrl: './script0116.component.scss'
})
export class Script0116Component {
  constructor (private loadingService: LoadingService
  ){}
  test!:string;

  changeData(){
    this.loadingService.changeData(this.test);
  }
}
