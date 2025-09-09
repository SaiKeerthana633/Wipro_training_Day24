import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { NgModel } from '@angular/forms';
import { NgModule } from '@angular/core';
export interface Student {
  studentId: number;
  name: string;
  city: string;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'reactiveforms';
   students: Student[] = [
    { studentId: 1, name: 'John Doe', city: 'New York' },
    { studentId: 2, name: 'Jane Smith', city: 'Los Angeles' }
  ];

  newStudent: Student = { studentId: 0, name: '', city: '' };
  editingIndex: number | null = null;

  addStudent() {
    if (!this.newStudent.name.trim() || !this.newStudent.city.trim()||this.newStudent.studentId===0) return;
    
    if (this.editingIndex === null) {
  this.newStudent.studentId = this.students.length ? this.students[this.students.length - 1].studentId + 1 : 1;
  this.students.push({ ...this.newStudent });
}else {
      this.students[this.editingIndex] = { ...this.newStudent };
      this.editingIndex = null;
    }

    this.newStudent = { studentId:0, name: '', city: '' };
  }

  editStudent(index: number) {
    this.editingIndex = index;
    this.newStudent = { ...this.students[index] };
  }

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }
  }
  

