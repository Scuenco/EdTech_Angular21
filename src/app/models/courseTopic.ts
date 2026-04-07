import { CourseLesson } from "./courseLesson";

export interface CourseTopic {
  id: number;
  topicName: string;
  isActive: true;
  sequence: number;
  courseId: number;
  lessons: CourseLesson[];
  courseName: string;
}
