import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CourseTopicService } from '../../../services/course-topic-service';
import { CourseTopic } from '../../../models/courseTopic';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-topics',
  imports: [RouterLink],
  templateUrl: './topics.html',
  styles: ``,
})
export class Topics implements OnInit {
  topics: CourseTopic[] | null = [];
  courseTopicService = inject(CourseTopicService);
  cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.courseTopicService.GetAllTopics().subscribe((response) => {
      if (response.status === 200 && response.body) {
        this.topics = response.body;
      }
      this.cdr.detectChanges();
    });
  }
  deleteTopic(id:number) {
    if (confirm('Are you sure to delete this topic?')) {
      this.courseTopicService.DeleteTopic(id).subscribe((response) => {
        if (response.status === 200) {
          this.topics = this.topics?.filter(t => t.id !== id) || null;
        }
      });
      this.cdr.detectChanges();
    }
  }
}