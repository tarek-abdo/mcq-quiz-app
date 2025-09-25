import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [MatToolbarModule, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar implements OnInit {
  user: any = null;
  constructor(private service: AuthService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
     this.service.user.subscribe((res:any)=>{
      if (res.role){
        this.user = res;
      }
      console.log(this.user)
      this.cdr.detectChanges();
     });
//     this.service.user.subscribe((res:any) => {
//   setTimeout(() => {
//     this.user = res.role ? res : null;
//   }, 0);
// });


  }
  logout(){
    const model={
      username: '',
      role: ''
    };
    this.user = null;
    this.service.login(model).subscribe(res=>{
        // this.user = null;
        this.service.user.next(res);
    })
}
}
