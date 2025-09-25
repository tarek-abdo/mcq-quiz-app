import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Exams } from './components/exams/exams';
import { SharedModule } from '../shared/shared-module';



@NgModule({
  declarations: [

  ],
  imports: [
    SharedModule,
    CommonModule,
    Exams
  ]
})
export class StudentModule { }
