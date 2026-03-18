import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterLink],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css'] 
})
export class ResetPasswordComponent {
  step = 1;
  emailAndPasswordForm: FormGroup;
  tokenForm: FormGroup;
  mesaj = '';
  error = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.emailAndPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
     newPassword: [
    '',
    [
      Validators.required,
      Validators.minLength(6),
       Validators.pattern(/^(?=.*[A-Z])(?=.*[\W_]).{6,}$/)
    ]
  ]
    });

    this.tokenForm = this.fb.group({
      token: ['', Validators.required]
    });
  }

  trimiteToken() {
  if (this.emailAndPasswordForm.invalid) return;
  const email = this.emailAndPasswordForm.value.email;

  this.http.post('https://localhost:7133/api/login/forgot-password', { email }).subscribe({
    next: () => {
      this.mesaj = 'Email trimis. Introdu codul de securitate.';
      this.error = '';
      this.step = 2;
    },
    error: (err) => {
      this.error = err.error;
      this.mesaj = '';
    }
  });
}


  finalizeazaResetarea() {
    if (this.tokenForm.invalid || this.emailAndPasswordForm.invalid) return;

    const request = {
      email: this.emailAndPasswordForm.value.email,
      token: this.tokenForm.value.token,
      newPassword: this.emailAndPasswordForm.value.newPassword
    };


    this.http.post('https://localhost:7133/api/login/reset-password', request).subscribe({
    next: () => {
      this.mesaj = 'Parola a fost resetată cu succes!';
      this.error = '';
      this.step = 1;
      this.emailAndPasswordForm.reset();
      this.tokenForm.reset();
    },
    error: (err) => {
      this.error = err.error;
      this.mesaj = '';
    }
  });
}
}
