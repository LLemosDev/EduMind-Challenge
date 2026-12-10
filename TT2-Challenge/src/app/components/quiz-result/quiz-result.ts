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

  get achievementImage() {
    let score = this._quizService.score;
    if(score === 3){
      return{
        image: "assets/achievement.png",
        alt: 'Medalha de ouro por acertar todas as perguntas',
        themeClass: 'badge-gold'
      }
    }
    if (score === 2) {
    return {
      image: 'assets/achievement2.png',
      alt: 'Medalha de prata por acertar 2 de 3 perguntas',
      themeClass: 'badge-silver'
    };
  }

  return {
    image: 'assets/achievement3.png',
    alt: 'Medalha de bronze pela participação no quiz',
    themeClass: 'badge-bronze'
  };
  }
}
