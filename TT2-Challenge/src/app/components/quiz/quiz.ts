import { Component, inject, Injector, viewChild, ElementRef, afterNextRender } from '@angular/core';
import { QuizService } from '../../services/quiz';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz',
  imports: [ReactiveFormsModule],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class Quiz {

  _quizService: QuizService = inject(QuizService);  // dependency injection
  private router: Router = inject(Router)
  private readonly injector = inject(Injector);
  private readonly nextButton = viewChild<ElementRef<HTMLButtonElement>>('nextBtn');

  answerForm = new FormGroup({
    alternative: new FormControl(null as number | null, Validators.required)
  });

  confirmAnswer(): void{
    if(this.answerForm.invalid || this._quizService.isConfirmed){
      return;
    }

    let alternative = this.answerForm.value.alternative;

    if(alternative === null || alternative === undefined){
      return;
    }

    this._quizService.selectAlternative(alternative);
    this._quizService.confirmAnswer();

    // Execute once right after angular renderize button in the DOM
    afterNextRender(() => {
      const btn = this.nextButton()?.nativeElement;
      if (btn) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        btn.focus({ preventScroll: true });
      }
    }, { injector: this.injector });
  }

  nextQuestion(): void {
    this._quizService.nextQuestion();
    this.answerForm.reset();

    if(this._quizService.completed){
      this.router.navigate(['/result'])
    }
  }

}
