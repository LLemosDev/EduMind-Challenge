import { CanActivateFn, Router } from '@angular/router';
import { QuizService } from '../services/quiz';
import { inject } from '@angular/core';

export const quizCompletedGuard: CanActivateFn = (route, state) => {

  const _quizService: QuizService = inject(QuizService);
  const router: Router = inject(Router)

  if(_quizService.completed){
    return true;
  }

  return router.createUrlTree(['lesson']);
};
