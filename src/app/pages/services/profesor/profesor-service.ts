import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProfesorService {
  constructor(private readonly http: HttpClient) {}

getAll(): Observable<any> {
  const token = localStorage.getItem("token");
  console.log(token);
  return this.http.get<any>(`${environment.host}/api/Teacher/getAll`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
  create(request: any):Observable<any> {
    console.log(request);
    return this.http.post<any>(`${environment.host}/api/Teacher/create`, request);
  }

  update(id: any, request : any) : Observable<any> {
    return this.http.put<any>(`${environment.host}/api/Teacher/update/${id}`, request);
  }

}

