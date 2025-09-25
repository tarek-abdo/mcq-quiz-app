import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatRadioModule} from '@angular/material/radio';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ToastrService } from 'ngx-toastr';



@Component({
  selector: 'app-register',
  imports: [MatFormFieldModule,MatInputModule, MatRadioModule, FormsModule, ReactiveFormsModule, RouterLink, MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements OnInit {

  userForm!: FormGroup;
  students:any[]=[];

  constructor(private fb:FormBuilder, private service: AuthService, private router: Router, private toaster: ToastrService  ) { }
  ngOnInit(): void {
    this.createForm()
    this.getStudents()
  }

  createForm(){
    this.userForm = this.fb.group({
      username:['', Validators.required],
      email:['', [Validators.required, Validators.email]],
      password:['', Validators.required],
      confirmPassword:['', Validators.required],
    })
  }

  getStudents(){
    this.service.getUsers('students').subscribe((res : any) =>{
    this.students = res
  })
  }

  submit(){
    const model = {
      username: this.userForm.value.username,
      email: this.userForm.value.email,
      password: this.userForm.value.password,
    }

    let index = this.students.findIndex(item => item.email == this.userForm.value.email);
    if(index != -1){
      this.toaster.error("الايميل موجود مسبقا", " ",{
        disableTimeOut: false,
        titleClass: "toastr_title",
        messageClass: "toastr_message",
        timeOut: 5000,
        progressBar: true,
        closeButton: true
      });
    } else {
      this.service.createUser(model).subscribe((res : any)=>{
      this.toaster.success("تم التسجيل بنجاح", " ",{
        disableTimeOut: false,
        titleClass: "toastr_title",
        messageClass: "toastr_message",
        timeOut: 5000,
        progressBar: true,
        closeButton: true
      });
      const model = {
        username: res.username,
        role: 'students',
        userId: res.id
      }
      this.service.login(model).subscribe(res=>{
        this.service.user.next(res);
        // this.cdr.detectChanges();
      this.router.navigate(['/subjects']);
  })
      this.router.navigate(['/subjects']);
  })
  }
  }

}
