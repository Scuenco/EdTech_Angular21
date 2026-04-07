export interface CourseLesson {
  id: number;
  lessonName: string;
  videoPath: string;
  contentPath: string;
  duration: string;
  sequence: number;
  isPreview: true;
  isActive: true;
  courseTopicId?: number;
  createdDate: Date;
  updatedDate: Date;
}
