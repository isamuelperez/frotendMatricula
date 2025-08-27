import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/login/auth-service';

@Component({
  selector: 'app-administrador',
  imports: [MenubarModule, RouterOutlet],
  templateUrl: './administrador.html',
  styleUrl: './administrador.css',
})
export class Administrador {
  items: MenuItem[] = [
    {
      label: 'Estudiantes',
      icon: 'pi pi-calendar-plus',
      routerLink: ['/administrador/estudiantes'],
    },
    {
      label: 'Profesores',
      icon: 'pi pi-book',
      routerLink: ['/administrador/profesores'],
    },

     {
      label: 'Materias',
      icon: 'pi pi-book',
      routerLink: ['/administrador/materias'],
    },
  ];

  constructor(private authService: AuthService) { }

  logOut(): void {
    this.authService.logOut();
  }
}
