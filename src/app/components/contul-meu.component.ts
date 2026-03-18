import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-contul-meu',
  standalone: true,
  templateUrl: './contul-meu.component.html',
  styleUrls: ['./contul-meu.component.css']
})
export class ContulMeuComponent implements OnInit {
  userName: string | null = null;
  userEmail: string | null = null;
  constructor(private router: Router) {}
ngOnInit(): void {
    this.userName = localStorage.getItem('userName');
    this.userEmail = localStorage.getItem('userEmail');
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
