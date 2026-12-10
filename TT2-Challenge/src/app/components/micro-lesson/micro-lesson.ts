import { Component } from '@angular/core';
import { Lesson } from '../../models/lesson';

@Component({
  selector: 'app-micro-lesson',
  imports: [],
  templateUrl: './micro-lesson.html',
  styleUrl: './micro-lesson.css',
})
export class MicroLesson {

  lesson: Lesson = {
    title: "Necessidade ou desejo?",

    content: "Necessidades são aquilo de que você precisa para viver e estudar: alimentação, " +
             "transporte para a escola, material escolar, remédios. Desejos são coisas que deixam " +
             "a vida mais gostosa, mas que podem esperar: um tênis de marca, um fone novo, um lanche " +
             "fora de casa. A mesma coisa pode ser necessidade para uma pessoa e desejo para outra. " +
             "Um celular simples pode ser necessário para estudar; trocar de celular só porque saiu " +
             "um modelo novo é um desejo. Antes de comprar, faça duas perguntas: 'Eu preciso disso " +
             "agora'? e 'O que acontece se eu esperar?'. Esperar 48 horas antes de uma compra por " +
             "impulso ajuda a decidir melhor e a guardar dinheiro para o que importa.",

    image: "assets/micro-lesson.png"
  }

}
