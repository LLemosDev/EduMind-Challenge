export interface Question {
    id: number;
    statement: string;
    alternatives: string[];
    correctAlternative: number;
    feedbackCorrect: string;
    feedbackIncorrect: string;
}
