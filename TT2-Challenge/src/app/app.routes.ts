import { Routes } from '@angular/router';
import { LessonPage } from './pages/lesson-page/lesson-page';
import { QuizResult } from './components/quiz-result/quiz-result';
import { quizCompletedGuard } from './guards/quiz-completed-guard';

export const routes: Routes = [
    { path: 'lesson', component: LessonPage },
    { path: 'result', component: QuizResult, canActivate: [quizCompletedGuard] },
    // path '' correspond to initial route
    { path: '', redirectTo: 'lesson', pathMatch: 'full' }, 
    // wildcard, capture any URL that doesn't match any route defined before
    { path: '**', redirectTo: 'lesson' }
];
