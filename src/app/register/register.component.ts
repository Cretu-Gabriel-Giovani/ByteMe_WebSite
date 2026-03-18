import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule,Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  mesaj: string = '';
 error: string = '';
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
   this.registerForm = this.fb.group({
  nume: ['', [Validators.required, Validators.minLength(6)]],
  email: ['', [Validators.required, Validators.email]],
  parola: [
    '',
    [
      Validators.required,
      Validators.minLength(6),
      Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).+$/)
    ]
  ]
});
  }
onSubmit() {
  if (this.registerForm.invalid) {
    Object.values(this.registerForm.controls).forEach(control => {
      control.markAsTouched(); // 🔥 forțează afișarea erorilor
    });
    return;
  }

  this.http.post('https://localhost:7133/api/login/register', this.registerForm.value).subscribe({
    next: () => {
      this.mesaj = 'Înregistrare reușită. Redirecționare către login...';
      this.error = '';
      setTimeout(() => this.router.navigate(['/login']), 2000);
    },
    error: (err) => {
      this.error = err.error;
      this.mesaj = '';
    }
  });
}

}

