import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Student_Registration_Form_Three';
  @ViewChild('studentForm') studentForm !: NgForm

  onstudentsubmit(){
    if(this.studentForm.invalid){
      return this.studentForm.control.markAllAsTouched()
    }
    console.log(this.studentForm.value);
    this.studentForm.reset()
    

  }
}
