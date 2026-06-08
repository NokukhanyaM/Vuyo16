import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { UserService } from '../../services/user.service';
import { RegisterRequest } from '../../models/register-request';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) { 

    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: ['USER', Validators.required]
    });
  }

  onRegister() {
    if (this.registerForm.invalid) return;

    const formData: RegisterRequest = this.registerForm.value;

    this.userService.register(formData).subscribe({
      next: (response) => {
        window.location.href = 'http://localhost:8081/api/auth/login';
      },
      error: (err) => {
        alert('Registration failed: ' + err.error?.error);
      }
    });
  }
}
