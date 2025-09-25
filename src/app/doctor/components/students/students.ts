import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { AuthService } from '../../../auth/services/auth';

@Component({
  selector: 'app-students',
  imports: [MatTableModule],
  templateUrl: './students.html',
  styleUrl: './students.scss'
})
export class Students implements OnInit {

  dataSource:any
  dataTable: any
  displayedColumns:any
  constructor(private service : AuthService, private cdr: ChangeDetectorRef) {
    this.displayedColumns = ['position', 'name', 'subjectName', 'degree'];
  }


  ngOnInit(): void {
    this.getStudents();
  }

  getStudents(){
    this.service.getUsers('students').subscribe((res:any)=>{
      this.dataSource = res?.map((student:any)=>{
        if(student?.subjects){
            return student?.subjects?.map((sub:any)=> {
              return {
                name: student.username,
                subjectName: sub.name,
                degree: sub.degree,
              }
        })
        } else {
          return [{
                name: student.username,
                subjectName: "-",
                degree: "لم يؤدي الامتحان",
              }]
        }

      })
      this.dataTable = [];

      this.dataSource.forEach((item:any) => {
        item.forEach((subItem:any) => {
          this.dataTable.push({
            name: subItem.name,
            subjectName: subItem.subjectName,
            degree: subItem.degree,
          });
      })
      })
      this.cdr.detectChanges();
      console.log(this.dataSource);
    });
  }
}

