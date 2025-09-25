import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared-module';
import { Login } from './components/login/login';
import { Register } from './components/register/register';



@NgModule({
  declarations: [
  ],
  imports: [
    SharedModule,
    CommonModule,
    Login,
    Register,

  ]
})
export class AuthModule { }
