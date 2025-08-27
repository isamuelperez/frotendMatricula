import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  constructor(private readonly http: HttpClient) {}

  getAll():Observable<any> {
    return this.http.get<any>(`${environment.host}/api/Student/getAll`);
  }
}
