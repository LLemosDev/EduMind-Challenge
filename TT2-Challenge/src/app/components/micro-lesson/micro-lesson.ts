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

    content: `
          <p><strong>Necessidades</strong> são aquilo de que você precisa para viver e estudar: alimentação, transporte para a escola, material escolar, remédios.</p>
          <p><strong>Desejos</strong> são coisas que deixam a vida mais gostosa, mas que podem esperar: um tênis de marca, um fone novo, um lanche fora de casa.</p>
          <p>A mesma coisa pode ser necessidade para uma pessoa e desejo para outra. Um celular simples pode ser <strong>necessário para estudar</strong>; trocar de celular só porque saiu um modelo novo é um <strong>desejo</strong>.</p>
          <p>Antes de comprar, faça duas perguntas: <strong>"Eu preciso disso agora?"</strong> e <strong>"O que acontece se eu esperar?"</strong>. <strong>Esperar 48 horas</strong> antes de uma compra por impulso ajuda a decidir melhor e a guardar dinheiro para o que importa.</p>
          `,

    image: "assets/micro-lesson.png"
  }

}
