import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MateriaService {

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get<any>(`${environment.host}/api/Materia/getAll`);
  }
}
