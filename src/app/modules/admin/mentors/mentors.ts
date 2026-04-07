import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { MentorService } from '../../../services/mentor-service';
import { Mentor } from '../../../models/mentor';
import { RouterLink } from '@angular/router';
import * as env from '../../../../environments/environment';

@Component({
  selector: 'app-mentors',
  imports: [RouterLink],
  templateUrl: './mentors.html',
  styles: ``,
})
export class Mentors implements OnInit {
  mentorService = inject(MentorService);
  mentors: Mentor[] = []
  cdr = inject(ChangeDetectorRef);
  imageServer: string = '';

  constructor() {
    this.imageServer = env.environment.imageServer;
  }

  ngOnInit() {
    this.mentorService.GetMentors().subscribe(response => {
      if (response.status === 200 && response.body) {
        this.mentors = response.body;
        this.cdr.detectChanges();
      }
    });
  }
  deleteMentor(id: number) {
    if (confirm('Are you sure you want to delete this mentor?')) {
      this.mentorService.DeleteMentor(id).subscribe(response => {
        if (response.status === 200) {
          this.mentors = this.mentors.filter(m => m.id !== id);
          this.cdr.detectChanges();
        }
      });
    }}
}
