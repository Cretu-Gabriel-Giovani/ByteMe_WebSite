import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Adaugă
import { RetetaService,Reteta } from '../services/reteta.service';
//import { Reteta } from '../services/reteta.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ Aici se adaugă
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  reteteRecomandate: Reteta[] = [];

  constructor(private retetaService: RetetaService) {}

  ngOnInit(): void {
    this.retetaService.getRandomRetete().subscribe(data => {
      this.reteteRecomandate = data;
    });
  }
}
