import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  errorMessage = '';
  loading = false;
  // loginForm: FormBuilder;
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }


  ngOnInit(): void {

  }

  login() {
    if (this.loginForm.invalid) return;

    this.loading = true;
    // console.log(this.loginForm.value);

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.messageService.add({ severity: "success", summary: "Success", detail: "Logged In Successfully", life: 3000 })
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        // console.log(err);
        this.errorMessage = err.error?.message || 'Login failed';
        this.loading = false;
      }
    });
  }
}