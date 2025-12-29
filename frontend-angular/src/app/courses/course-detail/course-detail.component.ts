import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CourseService } from '../../services/course.service';

@Component({
    selector: 'app-course-detail',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div *ngIf="course" class="course-detail">
      <h2>{{ course.title }}</h2>
      <p>{{ course.description }}</p>
      <p>Instructor: {{ course.instructorName }}</p>
      
      <h3>Assessments</h3>
      <!-- Link to assessments filtered by this course -->
      <a [href]="'/assessments?courseId=' + course.id">View Assessments</a>
    </div>
  `,
    styles: [`
    .course-detail { padding: 20px; }
  `]
})
export class CourseDetailComponent implements OnInit {
    course: any;

    constructor(private route: ActivatedRoute, private courseService: CourseService) { }

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.courseService.getCourseById(+id).subscribe(data => {
                this.course = data;
            });
        }
    }
}
