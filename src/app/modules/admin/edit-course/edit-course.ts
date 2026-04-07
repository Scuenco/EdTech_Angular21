import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mentor } from '../../../models/mentor';
import { Category } from '../../../models/category';
import { MentorService } from '../../../services/mentor-service';
import { CategoryService } from '../../../services/category-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';
import { FileService } from '../../../services/file-service';
import { CourseService } from '../../../services/course-service';
@Component({
  selector: 'app-edit-course',
  imports: [ReactiveFormsModule, RouterLink, NgIf, NgForOf],
  templateUrl: './edit-course.html',
  styles: ``,
})
export class EditCourse {
  courseForm: FormGroup;
  categories: Category[] | any;
  mentors: Mentor[] | any;
  fileToUpload: any;
  config = {
    placeholder: '',
    tabsize: 2,
    height: 200,
    toolbar: [
      ['style', ['style', 'bold', 'italic', 'underline', 'clear']],
      ['fontsize', ['fontname', 'fontsize', 'color']],
      ['para', ['ul', 'ol', 'paragraph']],
      ['insert', ['table', 'link']],
      ['misc', ['codeview']],
    ],
    fontNames: [
      'Helvetica',
      'Arial',
      'Arial Black',
      'Comic Sans MS',
      'Courier New',
      'Roboto',
      'Times',
    ],
  };

  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);
  private mentorService = inject(MentorService);
  private fileService = inject(FileService);
  private courseService = inject(CourseService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    this.courseForm = this.fb.group({
      id: [0],
      name: this.fb.control(null, [Validators.required]),// explicit syntax
      summary: [null, [Validators.required]], // shorthand syntax
      description: [null, Validators.required],
      difficultyType: ['', Validators.required],
      unitPrice: [null, Validators.required],
      categoryId: ['', Validators.required],
      url: [null, Validators.required],
      mentorId: [null, Validators.required],
      createdDate: [null],
      imageUrl: [''],
    });
  }
  ngOnInit(): void {
    this.categoryService.GetAll().subscribe((response) => {
      if (response.status === 200) {
        this.categories = response.body ;
      }
    });
    this.mentorService.GetMentors().subscribe((response) => {
      if (response.status === 200) {
        this.mentors = response.body ;
      }
    });
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.courseService.Get(id).subscribe((response) => {
          if (response.status === 200 && response.body) {
            const course = response.body;
            this.courseForm.patchValue(course);//update the value of form with course detail
            //this.courseForm.controls['categoryId'].setValue(course.categoryId.toString());
          }
        });
      }
    });
  }
  changeFile(files: any) {
    if (files.length == 0 )
      return;
    else {
      this.fileToUpload = <File>files[0];//read the 1st file only
    }
  }
  saveData() {
  if (this.fileToUpload != null) {
    const formData = new FormData();// JS to post a form w/ file detail
    formData.append('file', this.fileToUpload, this.fileToUpload.name);
    this.fileService.UploadFile(formData).subscribe((response) => {
      if (response.status === 200) {
        let filepath = response.body.dbPath;
        if (filepath != null) {
          this.courseForm.patchValue({ imageUrl: filepath });
          this.courseService.Update(this.courseForm.value).subscribe((response) => {
            if (response.status === 200) { //200: updated
              this.router.navigate(['/admin/courses']);
            }});
        }
      }
    });
  } else {//no banner file to upload, just update the course
    this.courseService.Update(this.courseForm.value).subscribe((response) => {
      if (response.status === 200) { //200: updated
        this.router.navigate(['/admin/courses']);
      }
    });
  }
  }
}
