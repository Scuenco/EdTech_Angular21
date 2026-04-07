import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CourseLessonService } from '../../../services/course-lesson-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CourseLesson } from '../../../models/courseLesson';

@Component({
  selector: 'app-lesson',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './lesson.html',
  styles: ``,
})
export class Lesson implements OnInit {
  lessonForm: FormGroup;
  topicId: number | undefined;
  lessonService = inject(CourseLessonService);
  cdr = inject(ChangeDetectorRef);
  route = inject(ActivatedRoute);
  router = inject(Router);

  constructor(private fb: FormBuilder) {
    this.lessonForm = this.fb.group({
      id: [0],
      lessonName: ['', Validators.required],
      contentPath: ['', Validators.required],
      videoPath: ['', Validators.required],
      duration: ['', Validators.required],
      isActive: [true, Validators.required],
      isPreview: [false, Validators.required],
      sequence: [null, Validators.required],
      courseTopicId: [this.topicId]
    });
  }
  ngOnInit() {
    // Get topicId from route parameters
    this.route.params.subscribe(params => {
      this.topicId = params['topicId'];
      let id = params['id'];
        this.lessonService.GetLesson(id).subscribe(response => {
        if (response.status === 200 && response.body) {
          const lesson = response.body;
          //console.log(lesson);
          this.lessonForm.patchValue(lesson);
          this.cdr.detectChanges();
        }
      });
    });
  }
  saveData() {
    const lesson: CourseLesson = this.lessonForm.value;
    lesson.courseTopicId = this.topicId;
    if (this.lessonForm.valid) {
      if (lesson.id && lesson.id > 0) {// Update existing lesson
        this.lessonService.UpdateLesson(lesson).subscribe(response => {
          if (response.status === 200) {
            this.router.navigate(['/admin/topic', this.topicId, 'lessons']);
          }});
      } else {// Add new lesson
        this.lessonService.AddLesson(lesson).subscribe(response => {
        if (response.status === 201) {
          this.router.navigate(['/admin/topic', this.topicId, 'lessons']);
        }
      });
      }
    }
  }
}

