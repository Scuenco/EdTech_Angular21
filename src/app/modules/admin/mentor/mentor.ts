import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FileService } from '../../../services/file-service';
import { MentorService } from '../../../services/mentor-service';

@Component({
  selector: 'app-mentor',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './mentor.html',
  styles: ``,
})
export class Mentor implements OnInit {
  mentorForm: FormGroup;
  fileToUpload: any;
  private fileService = inject(FileService);
  private mentorService = inject(MentorService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor(private fb: FormBuilder) {
    this.mentorForm = this.fb.group({
      id: [0],
      name: [null, Validators.required],
      email: [null, Validators.required],
      title: [null, Validators.required],
      biography: [null, Validators.required],
      skills: [null, Validators.required],
      imageUrl: [null]
    });
  }
  ngOnInit() {
    // Get mentorId from route parameters
    this.route.params.subscribe(params => {
      let id = params['id'];
      this.mentorService.GetMentor(id).subscribe(res => {
        if (res.status == 200 && res.body != null) {
          let mentor = res.body;
          this.mentorForm.controls['id'].setValue(mentor.id);
          this.mentorForm.controls['name'].setValue(mentor.name);
          this.mentorForm.controls['email'].setValue(mentor.email);
          this.mentorForm.controls['title'].setValue(mentor.title);
          this.mentorForm.controls['biography'].setValue(mentor.biography);
          this.mentorForm.controls['skills'].setValue(mentor.skills);
          this.mentorForm.controls['imageUrl'].setValue(mentor.imageUrl);
        } });
    });
  }
  changeFile(files: any){
    if (files.length == 0 ){
      return;
    }
    this.fileToUpload = <File>files[0];
    console.log(this.fileToUpload);
  }
  saveData(){
    if (this.mentorForm.valid) {
      if (this.mentorForm.value.id > 0) {// Update existing mentor
        this.mentorService.UpdateMentor(this.mentorForm.value).subscribe((response) => {
          if (response.status === 200) {
            this.router.navigate(['/admin/mentors']);
          }});
      } else {// Add new mentor
        const formData = new FormData();// JS to post a form w/ file detail
        formData.append('file', this.fileToUpload, this.fileToUpload.name);
        this.fileService.UploadFile(formData).subscribe((response) => {
          if (response.status === 200) {
            let filepath = response.body.dbPath;
            this.mentorForm.patchValue({ imageUrl: filepath });
            if (filepath != null) {
              this.mentorService.AddMentor(this.mentorForm.value).subscribe((response) => {
                if (response.status === 201) { //201: created
                  this.router.navigate(['/admin/mentors']);
                }});
            }
          }
        });
      }
    }
  }
}
