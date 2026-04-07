import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Course } from '../../../models/course';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../../services/catalog-service';
import { SafePipe } from '../../../safe-pipe';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-player',
  imports: [SafePipe, RouterLink],
  templateUrl: './player.html',
  styles: ``,
})
export class Player implements OnInit {
  course: Course | any;
  videoUrl: string = '';
  private route = inject(ActivatedRoute);
  private catalogService = inject(CatalogService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const name = params['name'];
      if (name != undefined) {
        this.catalogService.GetCourseWithLessons(name).subscribe((resp) => {
          if (resp.status == 200 && resp.body) {
            this.course = resp.body;
            this.videoUrl = this.course.demoUrl;
            this.cdr.markForCheck();
          }
        });
      }
    });
  }
  playVideo(videoUrl: string) {
    this.videoUrl = videoUrl;
  }
}
