import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {MatRadioModule} from '@angular/material/radio';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-login',
  imports: [MatRadioModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',

})

export class Login implements OnInit {
  loginForm!: FormGroup;
  users:any[]=[];
  type: string = 'students';

  constructor(private fb:FormBuilder, private service: AuthService, private router: Router, private toaster: ToastrService, private cdr: ChangeDetectorRef) { }
  ngOnInit(): void {
    this.getUsers();
    this.createForm();
  }

  createForm(){
    this.loginForm = this.fb.group({
      type: [this.type],
      email:['', [Validators.required, Validators.email]],
      password:['', Validators.required],
    })
  }

  getRole(event:any){
    this.type = event.value;
    this.getUsers();
  }

  getUsers(){
    this.service.getUsers(this.type).subscribe((res : any) =>{
    this.users = res
  })
  }

  submit(){
    let index = this.users.findIndex(item => item.email == this.loginForm.value.email && item.password == this.loginForm.value.password  );
    if(index == -1){
      this.toaster.error("  الايميل او كلمة المرور خطا", " ",{
        disableTimeOut: false,
        titleClass: "toastr_title",
        messageClass: "toastr_message",
        timeOut: 5000,
        progressBar: true,
        closeButton: true
      });
    } else {
      const model = {
        username: this.users[index].username,
        role: this.type,
        userId: this.users[index].id
      }
      this.service.login(model).subscribe(res=>{
        this.service.user.next(res);
        // this.cdr.detectChanges();
        this.toaster.success("تم تسجيل الدخول بنجاح", " ",{
        disableTimeOut: false,
        titleClass: "toastr_title",
        messageClass: "toastr_message",
        timeOut: 5000,
        progressBar: true,
        closeButton: true
      });
      this.router.navigate(['/subjects']);
  })
  }
  }


  }
