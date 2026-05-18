import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  Observable,
  startWith,
  switchMap,
} from 'rxjs';
import { Course } from '../../models/course.model';
import { CoursesService } from '../../services/courses.service';

@Component({
  selector: 'app-courses-page',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './courses-page.component.html',
  styleUrl: './courses-page.component.css',
})
export class CoursesPageComponent implements OnInit {
  private readonly coursesService = inject(CoursesService);

  readonly searchControl = new FormControl('', { nonNullable: true });
  filteredCourses$!: Observable<Course[]>;

  ngOnInit(): void {
    this.filteredCourses$ = this.searchControl.valueChanges.pipe(
      startWith(this.searchControl.value),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((query) => this.coursesService.searchByTitle(query)),
    );
  }
}
