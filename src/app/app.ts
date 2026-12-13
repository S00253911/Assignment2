import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthCustomService } from './core/auth/auth-custom.service';
import { inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected auth = inject(AuthCustomService);

  protected readonly title = signal('Assignment2');
}
