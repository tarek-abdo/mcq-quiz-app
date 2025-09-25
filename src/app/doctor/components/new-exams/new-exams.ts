import { Component, OnInit } from '@angular/core';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { DoctorService } from '../../services/doctor';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-exams',
  imports: [MatFormFieldModule, MatRadioModule, MatStepperModule, MatInputModule, MatButtonModule, ReactiveFormsModule, CommonModule],
  templateUrl: './new-exams.html',
  styleUrl: './new-exams.scss'
})
export class NewExams implements OnInit {

  name = new FormControl("");
  questionForm!:FormGroup
  questions: any[] = [];
  correctNum:any;
  startAdd:boolean = false;
  preview:boolean = false;
  subjectName:string = "";
  stepperIndex:number = 0;
  id: any;


  constructor(private fb: FormBuilder, private toastr: ToastrService, private service: DoctorService) { }

  ngOnInit(): void {
    this.createForm()
  }

  createForm(){
    this.questionForm = this.fb.group({
      question: ["", [Validators.required]],
      answer1: ["", [Validators.required]],
      answer2: ["", [Validators.required]],
      answer3: ["", [Validators.required]],
      answer4: ["", [Validators.required]],
      correctAnswer: [""]
    })
  }

  createQuestion(){
    if(this.correctNum){
      const model = {
        question: this.questionForm.value.question,
        answer1: this.questionForm.value.answer1,
        answer2: this.questionForm.value.answer2,
        answer3: this.questionForm.value.answer3,
        answer4: this.questionForm.value.answer4,
        correctAnswer: this.questionForm.value[this.correctNum]
      }
      this.questions.push(model)
      // console.log(this.questions);
      this.questionForm.reset()
    } else {
      this.toastr.error("من فضلك اختر الاجابة الصحيحة")
    }
    // console.log(this.questions)

      }
  start(){
    if(this.name.value == ""){
      this.toastr.error("من فضلك ادخل اسم المادة")
    } else {
      this.startAdd = true;
      this.subjectName = this.name.value || "";
      this.stepperIndex = 1;
    }
  }
  clearForm(){
    this.questionForm.reset()
  }
  cancel(){
    this.questionForm.reset();
    this.questions = [];
    this.subjectName = "";
    this.name.reset();
    this.stepperIndex = 0;
    this.startAdd = false;

  }
  getCorrect(event:any){
    this.correctNum = event.value
    console.log(event.value)
  }
  submit(){
    const model = {
      name : this.subjectName,
      questions : this.questions
    }


    if(this.preview){
      this.stepperIndex = 2
    } else {
       this.service.createSuject(model).subscribe((res:any)=>{
      this.preview = true;
      this.toastr.success("تم حفظ المادة بنجاح")
      this.id = res.id;
    })
  }
  }

  delete(index:any){
    this.questions.splice(index, 1);
    const model = {
      name : this.subjectName,
      questions : this.questions
    }
    this.service.updateSuject(model, this.id).subscribe((res:any)=>{
      this.toastr.success("تم حذف السؤال بنجاح")
    })
  }
}

