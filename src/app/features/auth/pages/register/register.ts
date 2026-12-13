import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { inject } from '@angular/core';
import { Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { input } from '@angular/core';
import { notBlank } from '../../../../shared/validators/not-blank.validator';
import { AuthCustomService } from '../../../../core/auth/auth-custom.service';
import { RegisterUserDto } from '../../../../core/models/user';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatCardModule, MatProgressBarModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private formBuilder = inject(FormBuilder);
  private userService = inject(AuthCustomService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  readonly id = input<string>();

  saving = signal(false);
  saveError = signal<string|null>(null);

  onSubmit(): void{

    const {name, email, password} = this.userForm.getRawValue();
    const newUser: RegisterUserDto = {name, email, password: password}; 
    const id = this.id(); 
  
    const request = this.userService.addUser(newUser);


    this.saving.set(true);
    this.saveError.set(null);

    request.subscribe({
      next: (response) => {
        this.snackBar.open(`${newUser.name} ${newUser.email} saved`, 'Close', { duration: 10000 });
        console.log('User registered successfully', response);
        this.router.navigate(['/']);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
      }
    });
  }

   userForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(1), notBlank]],
    email: ['', [Validators.required, notBlank]],
    password: ['',[Validators.required, Validators.minLength(6), Validators.maxLength(64)]]
  });

}