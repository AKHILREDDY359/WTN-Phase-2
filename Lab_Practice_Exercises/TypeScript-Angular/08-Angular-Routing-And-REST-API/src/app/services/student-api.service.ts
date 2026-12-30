import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

// Exercise 4 & 5: HttpClient calls Spring Boot REST API (/students)
// proxy.conf.json forwards /students to http://localhost:8080 (MySQL studentdb)
@Injectable({
  providedIn: 'root'
})
export class StudentApiService {
  private readonly apiUrl = '/students';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudentById(id: number): Observable<Student | null> {
    return this.http.get<Student | null>(`${this.apiUrl}/${id}`);
  }

  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  deleteStudent(id: number): Observable<string> {
    // responseType: 'text' works with Backend 02 which returns a plain String message
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}
