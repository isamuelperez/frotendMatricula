import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
   {
    path: '**',
    renderMode: RenderMode.Client
  },
  {
    path: 'administrador', 
    renderMode: RenderMode.Client
  }
];
