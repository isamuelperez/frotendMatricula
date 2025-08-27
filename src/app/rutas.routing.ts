import { Routes } from "@angular/router";
import { Administrador } from "./pages/components/administrador/administrador";
import { Estudiantes } from "./pages/components/administrador/estudiantes/estudiantes";
import { Materias } from "./pages/components/administrador/materias/materias";
import { Profesores } from "./pages/components/administrador/profesores/profesores";

export const lisRutas: Routes = [
  {
    path: '',
    component: Administrador,
    children: [
      { path: 'estudiantes', component:  Estudiantes},
      { path: 'profesores', component: Profesores },
      { path: 'materias', component: Materias },
    ],
  },
];
