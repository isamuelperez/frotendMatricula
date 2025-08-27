import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../../../services/login/auth-service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-form',
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    FloatLabelModule,
    PasswordModule,
  ],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm implements OnInit {
  public myForm!: FormGroup;
  public loginError: boolean = false;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private messageService: MessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadForm();
  }

  loadForm() {
    this.myForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  signIn() {
    this.authService.logIn(this.myForm.value).subscribe({
      next: (resp) => {
        if(resp.status == 200){
          this.router.navigate(['/administrador']);
        }
        console.log(resp);
        localStorage.setItem('isLoggedIn', 'true');
      
      },
      error: (error) => {
        console.log(error)
        this.messageService.add({
          severity: 'danger',
          summary: 'Fallo',
          detail: 'Error al obtener los registros',
          life: 3000,
        });
      },
    });
  }
}
