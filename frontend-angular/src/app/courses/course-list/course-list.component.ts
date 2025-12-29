import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-course-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="course-list">
      <h2>Available Courses</h2>
      <div *ngFor="let course of courses" class="course-card">
        <h3>{{ course.title }}</h3>
        <p>{{ course.description }}</p>
        <button (click)="enroll(course.id)">Enroll</button>
        <a [routerLink]="['/courses', course.id]">View Details</a>
      </div>
    </div>
  `,
    styles: [`
    .course-card { border: 1px solid #eee; padding: 15px; margin-bottom: 10px; }
    button { margin-right: 10px; }
  `]
})
export class CourseListComponent implements OnInit {
    courses: any[] = [];

    constructor(private courseService: CourseService) { }

    ngOnInit() {
        this.loadCourses();
    }

    loadCourses() {
        this.courseService.getAllCourses().subscribe(data => {
            this.courses = data;
        });
    }

    enroll(courseId: number) {
        this.courseService.enroll(courseId).subscribe({
            next: () => alert('Enrolled successfully!'),
            error: () => alert('Failed to enroll (maybe already enrolled?)')
        });
    }
}
