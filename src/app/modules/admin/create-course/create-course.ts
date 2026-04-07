import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mentor } from '../../../models/mentor';
import { Category } from '../../../models/category';
import { MentorService } from '../../../services/mentor-service';
import { CategoryService } from '../../../services/category-service';
import { Router, RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';
import { FileService } from '../../../services/file-service';
import { CourseService } from '../../../services/course-service';

@Component({
  selector: 'app-create-course',
  imports: [ReactiveFormsModule, RouterLink, NgIf, NgForOf],
  templateUrl: './create-course.html',
})
export class CreateCourse implements OnInit {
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
  }
  changeFile(files: any) {
    if (files.length == 0 )
      return;
    else {
      this.fileToUpload = <File>files[0];//read the 1st file only
    }
  }
  saveData() {
    const formData = new FormData();// JS to post a form w/ file detail
    formData.append('file', this.fileToUpload, this.fileToUpload.name);
    this.fileService.UploadFile(formData).subscribe((response) => {
      if (response.status === 200) {
        let filepath = response.body.dbPath;
        if (filepath != null) {
          this.courseForm.patchValue({ imageUrl: filepath });
          this.courseService.Add(this.courseForm.value).subscribe((response) => {
            if (response.status === 201) { //201: created
              this.router.navigate(['/admin/courses']);
            }});
        }
      }
    });
  }
}
