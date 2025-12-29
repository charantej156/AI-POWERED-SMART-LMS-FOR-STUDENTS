import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiUrl + '/auth';

    constructor(private http: HttpClient) { }

    login(loginRequest: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/signin`, loginRequest).pipe(
            tap((response: any) => {
                if (response.accessToken) {
                    localStorage.setItem('token', response.accessToken);
                }
            })
        );
    }

    register(signUpRequest: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/signup`, signUpRequest);
    }

    logout() {
        localStorage.removeItem('token');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }
}
