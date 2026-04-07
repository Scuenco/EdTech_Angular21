import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CourseLessonService } from '../../../services/course-lesson-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CourseLesson } from '../../../models/courseLesson';
import { SafePipe } from '../../../safe-pipe';

@Component({
  selector: 'app-lessons',
  imports: [RouterLink, SafePipe],
  templateUrl: './lessons.html',
  styles: ``,
})
export class Lessons implements OnInit {
  topicId: number = 0;
  courseLessons: CourseLesson[] | undefined;
  courseLessonService = inject(CourseLessonService);
  route = inject(ActivatedRoute);
  cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.topicId = params['topicId'];
      if (this.topicId) {
        this.courseLessonService.GetLessonsByTopic(this.topicId).subscribe(response => {
          if (response.status === 200 && response.body) {
            this.courseLessons = response.body;
            this.cdr.detectChanges();
          }
        });
      }
    });
  }
  deleteLesson(id: number) {
    if (confirm('Are you sure you want to delete this lesson?')) {
      this.courseLessonService.DeleteLesson(id).subscribe(response => {
        if (response.status === 200) {
          // Remove the deleted lesson from the list
          this.courseLessons = this.courseLessons?.filter(lesson => lesson.id !== id);
          this.cdr.detectChanges();
        }
      });}
    }
  }
