import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {MatRadioModule} from '@angular/material/radio';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../../../doctor/services/doctor';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../auth/services/auth';

@Component({
  selector: 'app-exams',
  imports: [MatRadioModule, CommonModule],
  templateUrl: './exams.html',
  styleUrl: './exams.scss'
})
export class Exams implements OnInit {

  id: any;
  subject: any ;
  user: any;
  total: number = 0;
  showResult: boolean = false;
  studentInfo: any;
  userSubjects: any[] = [];
  validExam: boolean = true;

  constructor(private route: ActivatedRoute, private service: DoctorService, private cdr: ChangeDetectorRef, private toastr: ToastrService, private auth: AuthService){
    this.id = this.route.snapshot.paramMap.get('id');
    this.getSubject();
     this.getLogedInUser();

   }

  ngOnInit(): void {


  }

  getSubject(){
    this.service.getSubject(this.id).subscribe((res:any)=>{
      this.subject = res;
      this.cdr.detectChanges();
    });
  }

    getLogedInUser(){
    this.auth.getRole().subscribe((res:any)=>{
      this.user = res;
      this.cdr.detectChanges();
      this.getUserData();
      console.log(this.user)
    })
  }

  getUserData(){
    this.auth.getStudent(this.user.userId).subscribe((res:any)=>{
      this.studentInfo = res;
      console.log(this.studentInfo)
      this.userSubjects = res?.subjects ? res?.subjects : [];
      this.cdr.detectChanges();
      this.checkValidExam();

    })
  }

  getAnswer(event:any){
    let value = event.value;
    let questionIndex = event.source.name;


    this.subject.questions[questionIndex].studentAnswer = value;
    this.cdr.detectChanges();
    //
    console.log(this.subject.questions)
  }

  getResult(){
    this.total = 0;
    for (let x in this.subject.questions){
      if (this.subject.questions[x].studentAnswer == this.subject.questions[x].correctAnswer){
        this.total++;
      }
  }
  this.showResult = true;
  // console.log("hello");
  // console.log(this.total)
  this.userSubjects.push({
    name: this.subject.name,
    id: this.id,
    degree: this.total
  });
  const model = {
    username: this.studentInfo.username,
    email: this.studentInfo.email,
    password: this.studentInfo.password,
    subjects: this.userSubjects
  }
  this.auth.updateStudent(this.user.userId, model).subscribe((res:any)=>{
    this.toastr.success("تم حفظ النتيجة بنجاح")

  });

  }

  checkValidExam(){
    for (let x in this.userSubjects){
      if (this.userSubjects[x].id == this.id){
        this.total = this.userSubjects[x].degree;
        this.validExam  = false;
         this.cdr.detectChanges();
        this.toastr.warning("لقد قمت بأداء هذا الامتحان من قبل", " ",{
          disableTimeOut: false,
          titleClass: "toastr_title",

        });
      }
    }
   this.cdr.detectChanges();

}

  delete(index:any){
    this.subject.questions.splice(index, 1);
    const model = {
      name : this.subject.name,
      questions : this.subject.questions
    }
    this.service.updateSuject(model, this.id).subscribe((res:any)=>{
      this.toastr.success("تم حذف السؤال بنجاح")
    });
    this.cdr.detectChanges();
  }

}
