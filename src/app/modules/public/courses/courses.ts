import { Component, inject, OnInit } from '@angular/core';
import { CourseService } from '../../../services/course-service';
import { Course } from '../../../models/course';
import { CourseList } from "../shared/course-list/course-list";

@Component({
  selector: 'app-courses',
  imports: [CourseList],
  templateUrl: './courses.html',
})
export class Courses implements OnInit {
  courseService = inject(CourseService);
  courses: Course[] = [];

  ngOnInit() {
    this.courseService.GetAll().subscribe({
      next: (resp: any) => {
        console.log(resp);
        this.courses = resp;
      },
    });
  }
}
