import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseTopicService } from '../../../services/course-topic-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Course } from '../../public/course/course';
import { CourseService } from '../../../services/course-service';

@Component({
  selector: 'app-topic',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './topic.html',
  styles: ``,
})
export class Topic implements OnInit {
  topicForm: FormGroup;
  courses: Course[] | any;
  topicService = inject(CourseTopicService);
  courseService = inject(CourseService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  constructor(private fb: FormBuilder) {
    this.topicForm = this.fb.group({
      id: [0],
      topicName: [null, Validators.required],
      isActive: [true, Validators.required],
      sequence: [null, Validators.required],
      courseId: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.courseService.GetAll().subscribe((response) => {
      if (response.status === 200 && response.body) {
        this.courses = response.body;// to populate the dropdown for course selection
      }
    });

    // for editing existing topic
    this.route.params.subscribe(params => {
      const topicId = params['id'];// get topic id from route parameters to determine if we are editing an existing topic or creating a new one
      if (topicId) {
        this.topicService.GetTopic(topicId).subscribe((response) => {
          if (response.status === 200 && response.body) {
            this.topicForm.patchValue(response.body);// populate the form with existing topic details for editing
          }
        });
      }
    });

  }
  saveData() {
    if (this.topicForm.valid) {
      const topic = this.topicForm.value;
      if (topic.id && topic.id > 0) {//editing existing topic
        this.topicService.UpdateTopic(topic).subscribe((response) => {
          if (response.status === 200) {
            this.router.navigate(['/admin/topics']);
          } });
      } else {//create new topic
        this.topicService.AddTopic(topic).subscribe((response) => {
          if (response.status === 201) {
            this.router.navigate(['/admin/topics']);
          } });
      }
    }
  }
}
