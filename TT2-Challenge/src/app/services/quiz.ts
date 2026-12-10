import { Injectable } from '@angular/core';
import { Question } from '../models/question';

@Injectable({
  providedIn: 'root',
})
export class QuizService {

  // Array of Objects used to store the questions
  questions: Question[] = [
    {
      id: 1,
      statement: 'Qual destes itens é uma necessidade para o Lucas?',
      alternatives: [
        'a) Uma capa nova para o celular',
        'b) Um caderno para as aulas',
        'c) Um lanche na cantina'
        
      ],
      correctAlternative: 1,
      feedbackCorrect: 'Acertou! O caderno é essencial para os estudos.',
      feedbackIncorrect: 'Ainda não. Esse item pode esperar; o caderno é essencial para os estudos.'
    },
    {
      id: 2,
      statement: 'Qual atitude ajuda a separar necessidade de desejo antes de comprar?',
      alternatives: [
        'a) Comprar logo para não perder a promoção',
        'b) Esperar 48 horas e perguntar se precisa mesmo',
        'c) Comprar o que os amigos têm'
      ],
      correctAlternative: 1,
      feedbackCorrect: 'Isso! Esperar ajuda a evitar compras por impulso.',
      feedbackIncorrect: 'Ainda não. Dar um tempo antes de comprar ajuda a decidir melhor.'
    },
    {
      id: 3,
      statement: 'Bianca tem R$ 50,00 de mesada. Ela precisa pagar R$ 20,00 de condução nesta semana e quer um lanche de R$ 35,00. O que faz mais sentido?',
      alternatives: [
        'a) Comprar o lanche e ver depois como paga a condução',
        'b) Pagar a condução e usar o que sobra com o lanche ou guardar',
        'c) Pedir dinheiro emprestado para fazer os dois'
      ],
      correctAlternative: 1,
      feedbackCorrect: 'Muito bem! Primeiro a necessidade, depois o desejo.',
      feedbackIncorrect: 'Ainda não. A condução é uma necessidade e vem antes do lanche.'
    }
  ];

  currentQuestionIndex = 0;
  selectedAlternative: number | null = null;
  answers: (number | null)[] = [];
  completed = false;

  // get makes currentQuestion be a property. So can be accessed using: this.currentQuestion
  get currentQuestion(): Question{
    return this.questions[this.currentQuestionIndex];
  }

  get score(): number {
    return this.answers.filter(
      (answer, index) => answer === this.questions[index].correctAlternative
    ).length;
  }

  get isConfirmed(): boolean {
    return this.answers[this.currentQuestionIndex] !== null &&
      this.answers[this.currentQuestionIndex] !== undefined;
  }

  selectAlternative(index: number): void {
    if (!this.isConfirmed){
      this.selectedAlternative = index;
    }
  }

  confirmAnswer(): void {
    if (this.selectedAlternative === null || this.isConfirmed) return;
    
    this.answers[this.currentQuestionIndex] = this.selectedAlternative;
  }

  nextQuestion(): void {
    if (!this.isConfirmed) return;

    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.selectedAlternative = null;
    } else {
      this.completed = true;
    }
  }

  restartQuiz(): void {
    this.currentQuestionIndex = 0;
    this.selectedAlternative = null;
    this.answers = [];
    this.completed = false;
  }

  get feedback(): [boolean, string]{
    let question = this.currentQuestion;
    let isCorrect = this.answers[this.currentQuestionIndex] === question.correctAlternative;

    return [
      isCorrect,
      isCorrect ? question.feedbackCorrect: question.feedbackIncorrect
    ]
  }

  get progressPercentage(): number {
  if (this.completed) {
    return 100;
  }

  return (this.currentQuestionIndex  / this.questions.length) * 100;
}

}
