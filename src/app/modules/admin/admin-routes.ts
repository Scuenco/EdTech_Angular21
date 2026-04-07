import { Routes } from '@angular/router';
import { AdminLayout } from './shared/admin-layout/admin-layout';
import { CreateCourse } from './create-course/create-course';
import { Courses } from './courses/courses';
import { Topic } from './topic/topic';
import { Topics } from './topics/topics';
import { adminAuthGuard } from '../../admin-auth-guard';
import { EditCourse } from './edit-course/edit-course';
import { Lessons } from './lessons/lessons';
import { Lesson } from './lesson/lesson';
import { Mentors } from './mentors/mentors';
import { Mentor } from './mentor/mentor';
import { Dashboard } from './dashboard/dashboard';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayout,
    canMatch: [adminAuthGuard],
    children: [
      { path: '', component: Dashboard },
      { path: 'courses', component: Courses },
      { path: 'courses/create', component: CreateCourse },
      { path: 'courses/edit/:id', component: EditCourse },
      { path: 'topics', component: Topics },
      { path: 'topic/create', component: Topic },
      { path: 'topic/edit/:id', component: Topic },
      { path: 'topic/:topicId/lessons', component: Lessons },
      { path: 'topic/:topicId/lesson', component: Lesson },
      { path: 'topic/:topicId/lesson/:id', component: Lesson },
      { path: 'mentors', component: Mentors },
      { path: 'mentor/create', component: Mentor },
      { path: 'mentor/edit/:id', component: Mentor },
    ],
  },
];
