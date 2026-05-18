import { Injectable } from '@angular/core';
import { delay, map, Observable, of } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly courses: Course[] = [
    { id: 1, title: 'Вступ до JavaScript', category: 'Frontend', duration: 12 },
    { id: 2, title: 'TypeScript для початківців', category: 'Frontend', duration: 10 },
    { id: 3, title: 'Angular: основи', category: 'Frontend', duration: 18 },
    { id: 4, title: 'RxJS у реальних проєктах', category: 'Frontend', duration: 8 },
    { id: 5, title: 'Node.js API', category: 'Backend', duration: 14 },
    { id: 6, title: 'Бази даних SQL', category: 'Backend', duration: 16 },
  ];

  getCourses(): Observable<Course[]> {
    return of(this.courses).pipe(delay(100));
  }

  searchByTitle(query: string): Observable<Course[]> {
    const normalized = query.trim().toLowerCase();

    return this.getCourses().pipe(
      map((courses) =>
        normalized
          ? courses.filter((course) =>
              course.title.toLowerCase().includes(normalized),
            )
          : courses,
      ),
    );
  }
}
