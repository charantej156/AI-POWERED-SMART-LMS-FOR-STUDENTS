import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CourseService {
    private apiUrl = environment.apiUrl + '/courses';

    constructor(private http: HttpClient) { }

    getAllCourses(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }

    getMyCourses(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/my`);
    }

    getCourseById(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    enroll(courseId: number): Observable<any> {
        return this.http.post(`${this.apiUrl}/${courseId}/enroll`, {});
    }
}
