import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { JwtModule } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  constructor(private router: Router, private http: HttpClient) { }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('isLoggedIn');
  }

  logIn(request: any): Observable<any> {
    console.log(request)
    return this.http.post<any>(
       `${environment.host}/api/User/authentication`,
        request
    ) .pipe(
        tap(response => {
          localStorage.setItem('token', response.data.token);
        })
      );
    
  }

  logOut(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
