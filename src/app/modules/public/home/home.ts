import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CourseList } from "../shared/course-list/course-list";

@Component({
  selector: 'app-home',
  imports: [RouterLink, CourseList],
  templateUrl: './home.html',
})
export class Home {

}
