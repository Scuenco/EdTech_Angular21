import { CourseTopic } from './courseTopic';
import { Mentor } from './mentor';

export interface Course {
  id: number;
  name: string;
  summary: string;
  description: string;
  sequence: number;
  imageUrl: string;
  demoUrl: string;
  url: string;
  unitPrice: number;
  difficultyType: number;
  createdDate: Date;
  updatedDate: Date;
  isActive: true;
  categoryId: number;
  //category: Category;
  mentorId: number;
  mentor: Mentor;
  courseTopics: CourseTopic[];
}
