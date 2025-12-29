import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AssessmentService {
    private apiUrl = environment.apiUrl + '/assessments';

    constructor(private http: HttpClient) { }

    getAssessmentsByCourse(courseId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/course/${courseId}`);
    }

    getAllAssessments(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }

    getAssessmentById(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    submitAssessment(submission: any): Observable<any> {
        return this.http.post<any>(`${environment.apiUrl}/submissions`, submission);
    }

    uploadAssessment(file: File): Observable<any> {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post<any>(`${this.apiUrl}/upload`, formData);
    }

    // New methods for results page
    getMySubmission(assessmentId: number): Observable<any> {
        return this.http.get<any>(`http://localhost:8080/api/submissions/my/${assessmentId}`);
    }

    getMySubmissions(): Observable<any[]> {
        return this.http.get<any[]>('http://localhost:8080/api/submissions/my');
    }

    generateFromPdf(file: File, difficulty: string): Observable<any> {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('courseId', '1'); // Default course for demo
        formData.append('difficulty', difficulty);
        return this.http.post<any>(`${this.apiUrl}/generate-from-pdf`, formData);
    }
}
