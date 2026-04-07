import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Course } from '../../../models/course';
import { AuthService } from '../../../services/auth-service';
import { User } from '../../../models/user';
import { CourseService } from '../../../services/course-service';
import { RouterLink } from '@angular/router';
import * as env  from '../../../../environments/environment';

@Component({
  selector: 'app-courses',
  imports: [RouterLink],
  templateUrl: './courses.html',
  styles: ``,
})
export class Courses implements OnInit {
  courses: Course[] | any;
  user: User| undefined;
  imgServer: string = '';
  private authService = inject(AuthService);
  private courseService = inject(CourseService);
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    this.user = this.authService.currentUser;
    this.imgServer = env.environment.imageServer;
  }
  ngOnInit() : void {
    if (this.user != undefined) {
      this.courseService.GetSubscribedCourses(this.user?.id).subscribe((response) => {
        if (response.status === 200) {
          this.courses = response.body;
          this.cdr.markForCheck(); 
        }
      });
    }
  }
}
