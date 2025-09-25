import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Register } from './auth/components/register/register';
import { NewExams } from './doctor/components/new-exams/new-exams';
import { Students } from './doctor/components/students/students';
import { Subjects } from './doctor/components/subjects/subjects';
import { Exams} from './student/components/exams/exams';
import { Login } from './auth/components/login/login';

export const routes: Routes = [
  {path:'login' , component:Login},
  {path:'register' , component:Register},
  {path:'newexam' , component:NewExams},
  {path:'students' , component:Students},
  {path:'subjects' , component:Subjects},
  {path:'exam/:id' , component:Exams},
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
