import { Component, inject } from '@angular/core';
import { QuizService } from '../../services/quiz';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz-result',
  imports: [],
  templateUrl: './quiz-result.html',
  styleUrl: './quiz-result.css',
})
export class QuizResult {

  _quizService: QuizService = inject(QuizService);
  private router: Router = inject(Router);

  restartQuiz(): void{
    this._quizService.restartQuiz();
    this.router.navigate(['lesson']);
  }


}
