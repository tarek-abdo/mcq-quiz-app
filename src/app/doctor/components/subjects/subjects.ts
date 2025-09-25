import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { DoctorService } from '../../services/doctor';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../auth/services/auth';
import { MatButtonModule } from '@angular/material/button';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';




@Component({
  selector: 'app-subjects',
  imports: [CommonModule, MatButtonModule, RouterLink],
  templateUrl: './subjects.html',
  styleUrl: './subjects.scss'
})
export class Subjects implements OnInit {

  constructor(private service: DoctorService, private auth: AuthService, private toaster: ToastrService, private cdr: ChangeDetectorRef , private ngZone: NgZone) { }
  subjects:any[] = [];
  user: any = {}


  ngOnInit(): void {
    this.getSubjects();
    this.getUserInfo();
  }

  // getSubjects(){
  //   this.service.getAllSubjects().subscribe((res:any)=>{
  //     this.subjects = res;
  //     console.log(this.subjects)
  //   })
  // }
//   getSubjects(){
//   this.service.getAllSubjects().subscribe((res:any)=>{
//     this.ngZone.run(() => {
//       this.subjects = res;
//     });
//   });
// }
getSubjects(){
  this.service.getAllSubjects().subscribe((res:any)=>{
    this.subjects = res;
    this.cdr.detectChanges();   // force a view update immediately
    console.log(this.subjects);
  });
}

  getUserInfo(){
    this.auth.getRole().subscribe((res:any)=>{
      this.user = res;
      this.cdr.detectChanges();
      console.log(this.user)
    })
  }

  delete(index:number){
    let id = this.subjects[index].id;
    this.subjects.splice(index, 1);
    this.service.deleteSubject(id).subscribe((res:any)=>{
      this.toaster.success('تم الحذف بنجاح')
    })
  }
}
