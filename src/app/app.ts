import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { AuthService } from './auth/services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('quiz-app');

  constructor( private service: AuthService ) {
  }

  ngOnInit(): void {
    this.getUserData()
  }

  getUserData(){
    this.service.getRole().subscribe((res:any)=>{
      this.service.user.next(res);
    })
  }
}

