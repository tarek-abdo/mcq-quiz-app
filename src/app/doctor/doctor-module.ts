import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { SharedModule } from '../shared/shared-module';
import { NewExams } from './components/new-exams/new-exams';
import { Students } from './components/students/students';
import { Subjects } from './components/subjects/subjects';

@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    SharedModule,
    NewExams,
    Students,
    Subjects
  ]
})
export class DoctorModule { }
