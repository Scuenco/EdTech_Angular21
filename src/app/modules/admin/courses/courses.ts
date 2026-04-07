import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Course } from '../../../models/course';
import { CourseService } from '../../../services/course-service';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-courses',
  imports: [RouterLink],
  templateUrl: './courses.html',
})
export class Courses implements OnInit {
  courses: Course[] | null = [];
  courseService = inject(CourseService);
  cdr = inject(ChangeDetectorRef);
  imageServer: string = environment.imageServer;

  ngOnInit() {
    this.courseService.GetAll().subscribe((response) => {
      if (response.status === 200) {
        this.courses = response.body;
        this.cdr.detectChanges();
      }
    });
  }
  Delete(id:number) {
  if (confirm('Are you sure to delete this course?')) {
    this.courseService.Delete(id).subscribe((response) => {
      if (response.status === 200) {
        this.courses = this.courses?.filter(c => c.id !== id) || null;
        this.cdr.detectChanges();
      }
    });
  }}
}
