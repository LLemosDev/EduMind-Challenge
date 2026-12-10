import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuizService } from './services/quiz';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TT2-Challenge');

  protected readonly _quizService: QuizService = inject(QuizService)
}
