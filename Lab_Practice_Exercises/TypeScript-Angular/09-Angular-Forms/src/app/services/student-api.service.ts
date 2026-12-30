import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

// Exercise 5: Submit validated form data to Spring Boot REST API (/students)
@Injectable({
  providedIn: 'root'
})
export class StudentApiService {
  private readonly apiUrl = '/students';

  constructor(private http: HttpClient) {}

  registerStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }
}
