import { Component } from '@angular/core';
import { MicroLesson } from '../../components/micro-lesson/micro-lesson';
import { Quiz } from '../../components/quiz/quiz';

@Component({
  selector: 'app-lesson-page',
  imports: [MicroLesson, Quiz],
  templateUrl: './lesson-page.html',
  styleUrl: './lesson-page.css',
})
export class LessonPage {}
