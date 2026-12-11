# EduMind-Challenge
Repositório para desafio de bolsa no projeto EduMind

## 🌐 Acesse a aplicação
Acesse a aplicação publicada no Netlify<br>
**https://edumind-challenge.netlify.app/lesson**

## Parte 1: Como Rodar o Projeto e Decisões de Arquitetura

### a) Instruções para Abrir e Rodar o Projeto

#### Pré-requisitos
Para executar a aplicação localmente, certifique-se de ter instalados em sua máquina:
* **Node.js** (versão LTS compatível com Angular 21, ex.: Node 20+ ou 22+) e gerenciador de pacotes **npm**
* **Angular CLI** na versão **21.2.32** (`npm install -g @angular/cli@21.2.32`)

Todas as dependências do projeto e scripts de execução estão declarados no arquivo **`package.json`** na raiz do repositório.

#### Passo a Passo de Execução
1. **Clone o repositório e acesse a pasta do projeto:**
   ```bash
   git clone <url-do-repositorio>
   cd <nome-da-pasta-do-projeto>
   ```
2. **Instale as dependências listadas no `package.json`:**
   ```bash
   npm install
   ```
3. **Inicie o servidor de desenvolvimento:**
   ```bash
   ng serve
   ```
   *(Ou execute `npm start`)*
4. **Acesse no navegador:**
   Abra `http://localhost:4200/`. A aplicação recarregará automaticamente caso você altere qualquer arquivo-fonte.

---

### b) Decisões de Arquitetura e Design

O projeto foi desenvolvido utilizando **Angular com Componentes Standalone**, priorizando código limpo, semântico, separação clara de responsabilidades e aderência fiel à identidade visual proposta (paleta baseada em verde-petróleo `--color-primary: #0F766E` e âmbar `--color-accent: #FBBF24`, centralizada via variáveis CSS globais no `styles.css`).

#### Estrutura de Pastas e Responsabilidades

```text
public/
├── favicon.ico
└── assets/
    ├── achievement.png      # Medalha de ouro (3/3 acertos)
    ├── achievement2.png     # Medalha de prata (2/3 acertos)
    ├── achievement3.png     # Medalha de bronze (0/3 ou 1/3 acertos)
    └── micro-lesson.png     # Ilustração principal da microlição

src/app/
├── components/
│   ├── micro-lesson/        # Exibe o conteúdo teórico formatado ("Necessidade x Desejo") e a ilustração
│   ├── quiz/                # Gerencia a exibição das perguntas, alternativas, estados visuais e feedback imediato
│   └── quiz-result/         # Apresenta a medalha dinâmica, placar final, resumo por questão e botão de reinício
├── guards/                  # Guarda de rota funcional (quizCompletedGuard) que protege o acesso direto à tela de resultados
├── models/                  # Interfaces e tipagens TypeScript (estrutura da microlição, perguntas, alternativas e feedback)
├── pages/
│   └── lesson-page/         # Página contêiner que integra a microlição e o quiz em um grid responsivo (lado a lado no desktop, empilhado no mobile)
└── services/                # Serviço centralizado (QuizService) que mantém o estado reativo do quiz, pontuação, progresso e regras de validação
```

#### Fluxo de Execução da Aplicação

O fluxo da aplicação é organizado em etapas sequenciais, desde a apresentação do conteúdo teórico até a exibição dos resultados do questionário:

* **Inicialização:** Ao acessar a aplicação, o Angular Router carrega a `lesson-page`, responsável por integrar os componentes da microlição e do quiz. O `QuizService` disponibiliza o estado inicial da atividade.

* **Apresentação da Microlição:** O componente `micro-lesson` apresenta o conteúdo teórico armazenado em estruturas TypeScript, permitindo que o estudante consulte os conceitos antes de responder às questões.

* **Execução do Quiz:** O componente `quiz` apresenta as perguntas e alternativas. O estudante seleciona uma alternativa e confirma sua resposta, acionando a lógica centralizada no `QuizService`.

* **Validação e Feedback:** O serviço verifica se a alternativa selecionada está correta, atualiza a pontuação e registra o feedback correspondente. Após a confirmação, a resposta é bloqueada para evitar alterações, permitindo que o estudante avance para a próxima pergunta.

* **Conclusão da Atividade:** Após responder às três perguntas, o serviço atualiza o estado de conclusão do quiz, permitindo a navegação para a rota `/result`.

* **Exibição dos Resultados:** O `quizCompletedGuard` verifica se a atividade foi concluída antes de permitir o acesso à rota de resultados. Em seguida, o componente `quiz-result` apresenta a pontuação final, a medalha correspondente ao desempenho e o resumo das respostas.

* **Reinício:** O estudante pode utilizar a opção de refazer a atividade, reiniciando o estado do quiz para realizar uma nova tentativa.

#### Principais Decisões Técnicas

* **Composição via `lesson-page`:** Em vez de acoplar a teoria diretamente dentro do componente de perguntas, os componentes `micro-lesson` e `quiz` foram mantidos independentes e reunidos dentro da página `lesson-page`. Isso facilita a organização do layout em **CSS Grid** (duas colunas no desktop e coluna única no mobile) e permite reaproveitar cada bloco isoladamente.
* **Gerenciamento de Estado Centralizado (`QuizService`):** Toda a lógica de negócio — índice da pergunta atual, alternativa selecionada, trava após confirmação, cálculo de pontuação e progresso — fica concentrada no `QuizService` (injetado via `inject()`). Dessa forma, o cabeçalho global (`AppComponent`) consome o progresso em tempo real para atualizar a barra amarela no topo sem acoplamento entre componentes irmãos.
* **Proteção de Rotas (`quizCompletedGuard`):** A navegação entre a lição (`/lesson`) e a tela de resultados (`/result`) é controlada pelo Angular Router com um *Functional Guard*. Caso o usuário tente acessar a rota de resultados diretamente pela URL sem ter concluído as 3 perguntas, o guard bloqueia o acesso e o redireciona de volta para a atividade.
* **Conteúdo Desacoplado e Tipado (`models` + `[innerHTML]`):** Nenhum dado da microlição ou do quiz foi fixado diretamente nos templates HTML. Os textos explicativos são armazenados no TypeScript com tags semânticas (`<p>` e `<strong>`) para destacar conceitos-chave e renderizados via `[innerHTML]`, enquanto o feedback das questões utiliza tuplas tipadas `[boolean, string]` para controlar simultaneamente o estado visual (acerto/erro) e o texto explicativo.
* **Feedback Visual Dinâmico na Tela de Resultados:** No componente `quiz-result`, um *getter* avalia a pontuação final do usuário para selecionar dinamicamente a medalha correspondente (`achievement.png`, `achievement2.png` ou `achievement3.png`), harmonizar a cor do círculo de destaque e atualizar o texto alternativo (`alt`) da imagem.

## Parte 2: Acessibilidade

Para garantir que a interface seja utilizável por diferentes perfis de estudantes, incluindo pessoas que navegam via teclado ou tecnologias assistivas (leitores de tela), foram aplicadas as seguintes práticas de acessibilidade:

* **Idioma e Hifenização Semântica:** Configuração explícita de `lang="pt-BR"` na tag raiz `<html>` do `index.html`, assegurando que leitores de tela utilizem a síntese de voz correta em português e que o mecanismo de hifenização automática (`hyphens: auto`) divida as sílabas corretamente nos textos justificados da microlição.
* **Contraste de Cores e Independência Cromática:**
  * Uso de paleta com alto contraste entre texto principal, superfícies brancas (`--color-surface`) e a cor primária verde-petróleo (`--color-primary: #0F766E`), além de destaques em âmbar (`--color-accent: #FBBF24`) para estados ativos e barra de progresso.
  * Os feedbacks de acerto e erro no quiz e na tela de resultados não dependem exclusivamente de cor (verde/vermelho): são acompanhados por bordas espessas diferenciadas, textos explicativos claros e ícones/indicadores explícitos (`✔ acertou` / `✖ errou`).
* **Textos Alternativos (`alt`) Descritivos e Dinâmicos:**
  * Inclusão de atributo `alt` significativo na ilustração da microlição.
  * Na tela de resultados, o atributo `alt` da medalha de conquista é gerado dinamicamente conforme o desempenho do usuário (medalha de ouro para `3/3`, prata para `2/3` e bronze para `1/3` ou `0/3`), comunicando o resultado real em vez de uma descrição genérica.
* **Rótulos, Semântica HTML e Regiões Vivas (`ARIA`):**
  * Uso de tags semânticas (`<header>`, `<main>`, `<section>`, `<figure>`, listas `<ul>/<li>` e `<button type="button">`) para estruturar a hierarquia da página.
  * Rótulos explícitos e estados semânticos nas alternativas do quiz, bloqueando alterações após a confirmação da resposta (`disabled` / estados travados).
  * Aplicação de `aria-live="polite"` e `aria-atomic="true"` na caixa de feedback (`feedback-box`) para que leitores de tela anunciem automaticamente a explicação assim que o usuário confirma a resposta, sem interromper abruptamente a leitura atual.
  * Uso da classe utilitária `.sr-only` (visualmente oculta, mas acessível a leitores de tela) para manter títulos estruturais na tela de resultados sem poluir o layout visual.
* **Navegação por Teclado e Gerenciamento de Foco:**
  * Todos os controles interativos (alternativas, botão de confirmar, avançar e refazer atividade) são acessíveis sequencialmente via tecla `Tab` e acionáveis com `Enter` ou `Espaço`.
  * Estilização dedicada de foco via `:focus-visible` (anel de contorno em destaque com `outline-offset`), tornando evidente qual elemento está ativo no teclado sem exibir bordas indesejadas no clique do mouse.
  * Ao confirmar uma resposta no quiz, o foco é transferido programaticamente para o botão **Próxima pergunta** (`focus({ preventScroll: true })`) combinado com rolagem suave (`scrollIntoView`), permitindo que usuários de teclado avancem para a próxima etapa pressionando `Enter` diretamente e evitando que o botão fique oculto fora da área visível em telas menores.
* **Responsividade e Layout Adaptativo (`@media`):**
  * **Abordagem Mobile-First (`@media (min-width: 768px)`):** Em telas menores (`< 768px`), o layout utiliza CSS Grid em coluna única (`grid-template-columns: 1fr`), empilhando o texto da microlição acima do quiz para facilitar a leitura sem apertos horizontais. A partir de `768px` (desktop), a *media query* reorganiza a grade para duas colunas (`grid-template-columns: 1fr 1fr`) alinhadas pelo topo (`align-items: start`), permitindo consultar o conteúdo teórico e responder às perguntas lado a lado.
  * **Cabeçalho e Barra de Progresso Fixos Apenas no Mobile (`position: sticky`):** Como o empilhamento vertical no celular exige rolagem para percorrer a microlição e o quiz, o cabeçalho com o título da trilha e a barra de progresso foi fixado no topo com `position: sticky; top: 0` e sombra sutil, mantendo o senso de localização e avanço sempre visível sem sobrepor o conteúdo inicial. No desktop (`>= 768px`), a *media query* retorna o cabeçalho para `position: static` e compacta os espaçamentos verticais da tela de resultados para que todo o resumo caiba na altura da janela sem rolagem desnecessária.
  * **Tipografia Fluida:** Uso de unidades relativas (`rem`) para fontes e espaçamentos, combinadas com `hyphens: auto` nos parágrafos justificados para evitar lacunas exageradas entre palavras em telas estreitas.

## Parte 3: Relatório de Testes

Defeitos encontrados no arquivo `pagina_teste.html`, acompanhados dos passos para reproduzi-los, resultado esperado, resultado obtido, gravidade, dispositivo/navegador utilizado e uma possível solução para o problema

### 1 - Falta de Responsividade

**Como reproduzir**:<br>
Abra o arquivo `pagina_teste.html` no seu navegador, clique com o botão direito do mouse e abra o inspecionar, ou use o atalho `Ctrl+Shift+i`. Selecione o segundo ícone ao lado da barra de ferramentas, ou use o atalho `Ctrl+Shift+m`. Também é possível redimensionar o tamanho da tela até o comprimento mínimo, ou abrir o arquivo no celular para notar o defeito.

**Resultado Esperado**:<br>
Ter um layout responsivo em qualquer dispositivo, seja ele celular, notebook, iPad e que se adapte a qualquer dimensão de tela

**Resultado Obtido**:<br>
Um layout não responsivo, que quebra a partir de uma dimensão específica, sendo inviável para dispositivos móveis.

**Gravidade:**<br>
Média, pois mesmo sendo um problema fácil de se resolver, um layout desse no ar poderia causar péssimas impressões e prejudicar a experiência do usuário.

**Dispositivo utilizado:**<br>
Notebook, com navegador Google Chrome na dimensão de um iPhone SE: 375 x 667, simulado pelo DevTools

**Possível solução sugerida**:<br>
Utilizar a notação `@media` no CSS para aplicar estilos responsivos e diferentes variando para cada dispositivo.<br>
Rever a propriedade `width` na classe `.container` que apresenta largura fixa de 760px, sem adaptação para telas menores.<br>

### 2 - Cálculo Incorreto do Resultado

**Como Reproduzir**:<br>
#### Situação 1<br>
Preencha um nome para meta, selecione um valor para sua meta e um valor **não múltiplo** da sua meta para guardar por semana, em seguida clique em calcular

#### Situação 2<br>
Preencha um nome para meta, selecione um valor para sua meta e um valor **maior** que sua meta para guardar por semana, em seguida clique em calcular

Exemplos de input para [Situação 1](#situação-1):
#### Exemplo 1
Nome da meta: Qualquer<br>
Valor da meta: R$ 100.00<br>
Valor a ser guardado por semana: R$ 9.00

#### Exemplo 2
Nome da meta: Qualquer<br>
Valor da meta: R$ 50.50<br>
Valor a ser guardado por semana: R$ 5.00
<br>

Exemplo de input para [Situação 2](#situação-2):
#### Exemplo 3
Nome da meta: Qualquer<br>
Valor da meta: R$ 10<br>
Valor a ser guardado por semana: R$ 11

**Resultado Esperado**:<br> 
[Situação 1](#situação-1)<br>
Para o [Exemplo 1](#exemplo-1) era esperado o valor de 12 semanas<br>
Para o [Exemplo 2](#exemplo-2) era esperado o valor de 11 semanas<br>

[Situação 2](#situação-2)<br>
Para o [Exemplo 3](#exemplo-3) era esperado o valor de 1 semana

**Resultado Obtido**:<br>
[Situação 1](#situação-1)<br> 
Para o [Exemplo 1](#exemplo-1): 11 semanas<br>
Para o [Exemplo 2](#exemplo-2): 10 semanas<br>

[Situação 2](#situação-2)<br>
Para o [Exemplo 3](#exemplo-3): 0 semanas


**Gravidade:**<br> Alta, pois esse defeito representa um erro nas regras de negócio da aplicação

**Dispositivo utilizado**:<br>
Notebook, com navegador Google Chrome

**Possível solução sugerida**:<br>
O erro estava no arredondamento, para solucionar isso de forma rápida e simples basta trocar o `Math.floor()` por `Math.ceil()` que arredonda o resultado para cima, evitando o uso desnecessário de condicionais

#### Sugestão
```js
var semanas = Math.ceil(meta / semanal);
```

### 3 - Botão de Limpar com Funcionamento Incompleto

**Como Reproduzir**:<br>
Preencha um nome para a meta, selecione quaisquer valores para meta e semanal e clique no botão de calcular e em seguida no botão de limpar

**Resultado Esperado**:<br>
Reset total de todos os campos de input e a mensagem de resultado não aparecendo na tela

**Resultado Obtido**:<br>
Campos de input limpos, mas mensagem de resultado permaneceu na tela

**Gravidade**:<br>
Baixa, apenas um erro no evento do botão de limpar, podendo ser corrigido facilmente

**Dispositivo utilizado**:<br>
Notebook, com navegador Google Chrome

**Possível solução sugerida**:<br>
Alterar o `EventListener` do botão limpar, adicionando o elemento HTML que contém a mensagem de resultado e limpando o conteúdo dentro dele

#### Sugestão<br>
Código que poderia ser colocado no final da função `EventListener` do botão limpar
```js
resultado.textContent = '';
resultado.style.display = 'none'
```

### 4 - Falta de Validação Apropriada nos Inputs

**Como Reproduzir**:<br>
Não preencha o nome, selecione um valor para meta e um valor negativo para o semanal, ou vice-versa

**Resultado Esperado**:<br>
Mensagem de valores inválidos, barrando o cálculo do resultado final. Mensagem requisitando um nome válido para meta

**Resultado Obtido**:<br>
Resultado final com valores negativos e meta sem nome<br>

#### Exemplo:<br>
Meta sem nome, ou com espaços vazios<br>
Valor da meta: 10<br>
Valor semanal: -1<br>
Resultado: `Guardando R$ -1,00 por semana, você atinge a sua meta em -10 semanas.`<br>

>[!Note]
>Note que o usuário poderia colocar dois valores negativos resultando em uma quantidade de semanas positivas, mas ainda assim, ele não deveria ser capaz de colocar valores negativos.

**Gravidade**:<br>
Média, apenas uma falta de validação podendo ser corrigida facilmente, mas que permite o usuário de realizar cálculos com informações inválidas, apresentando resultados sem sentido

>[!Note]
>Embora esse desafio tenha apenas Frontend, as validações de campo devem ser feitas tanto no Backend quanto no Frontend, **nunca** se deve confiar no cliente

**Dispositivo utilizado**:<br>
Notebook, com navegador Google Chrome


#### Possíveis Soluções Sugeridas<br>
Código que poderia ser colocado após a atribuição da variável  `nome` para validar nomes vazios

```js
if(nome === ""){
    resultado.textContent = "Insira um nome para sua meta";
    resultado.style.display = 'block';
    return
    }
```
<br>

Código que poderia ser colocado após a atribuição das variáveis `meta` e `semanal` para validar números menores ou iguais a zero

```js
if(meta <= 0 || semanal <= 0){
    resultado.textContent = 'Insira valores válidos, positivos, maiores que 0 para realizar o cálculo';
    resultado.style.display = "block";
    return
    }
```

>[!Note]
>**OBS:** Caso o usuário escolhesse um valor para a meta e colocasse R$ 0 no valor semanal, apareceria a mensagem `Guardando R$ 0,00 por semana, você atinge a meta em Infinity semanas.` Com a sugestão acima esse problema também já é resolvido

### 5 - Link para Página Inexistente

**Como Reproduzir**:<br>
Clique no link "Ver dicas de economia" na parte inferior do formulário

**Resultado Esperado**:<br>
Redirecionamento para a página que contém dicas de economia, conforme indicado no link

**Resultado Obtido**:<br>
Erro de arquivo inexistente, o navegador tenta acessar `dicas-de-economia.html`, mas a página não existe

**Gravidade**:<br>
Baixa, pois é uma funcionalidade secundária e não compromete o funcionamento do simulador

**Dispositivo utilizado**:<br>
Notebook, com navegador Google Chrome


**Possível Solução Sugerida**:<br>
Verificar com o responsável pelo envio se a página dicas-de-economia.html deveria fazer parte do projeto. Caso ela tenha sido omitida, disponibilizar o arquivo no diretório esperado. Caso contrário, ajustar o link para um destino válido ou removê-lo.<br>

**Sugestão Temporária**:<br>
Enquanto a finalidade do link não for confirmada, ocultar temporariamente o link ou desabilitar sua interação, evitando que o usuário seja direcionado para uma página inexistente.
Não seria recomendado utilizar apenas `href="#"` pois isso poderia causar a impressão que o link funciona, sendo que ele não redirecionaria o usuário para uma nova página

### 6 - Ausência de Suporte a Tecla Enter
**Como Reproduzir**:<br>
Preencha um nome para meta, preencha os valores de meta e semanal, pressione a tecla `Enter` do seu teclado

**Resultado Esperado**:<br>
Cálculo efetuado e mensagem de resultado final aparecendo na tela

**Resultado Obtido**:<br>
Nada acontece

**Gravidade**:<br>
Baixa, pois é apenas uma limitação de usabilidade, que impede o usuário de executar o cálculo pelo teclado, ainda assim prejudica a sua experiência

**Dispositivo utilizado**:<br>
Notebook, com navegador Google Chrome


**Possível Solução Sugerida**:<br>
Colocar os campos e botões dentro de um formulário com evento `submit`, o que permitiria que o cálculo fosse executado tanto pelo teclado quanto pelo botão, e alterar o JavaScript, substituindo o `EventListener` do botão de calcular por um `EventListener` para o formulário, e dentro dele um `event.preventDefault()` para que a página não seja recarregada<br>

**Sugestões**:<br>

Código para adicionar formulário
```html
<form id="formulario">
    <!-- Outros campos de input -->

    <div class="botoes">
        <button id="calcular" type="submit">Calcular</button>
        <button id="limpar" type="button">Limpar</button>
  </div>
</form>
```
<br>

Código para mudar no JavaScript
```js
document.getElementById('formulario').addEventListener('submit', function(event) {
    event.preventDefault();

    // Lógica do cálculo se mantém inalterada
});
```

## Declaração de Uso de Inteligência Artificial

**Usei ferramentas de Inteligência Artificial neste desafio?** (X) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Finalidade de uso | O que foi modificado ou conferido posteriormente |
|---|---|---|---|
| Estrutura da tela | ChatGPT GPT-6 (OpenAI) | Gerar código | Mudanças em propriedades de elementos HTML |
| Quiz | ChatGPT GPT-6 (OpenAI) | Revisar e melhorar código |  |
| Quiz | ChatGPT GPT-6 (OpenAI) | Criticar e analisar decisões de arquitetura |  |
| Quiz | ChatGPT GPT-6 (OpenAI) | Explicar conceitos |  |
| Estilo e responsividade | Gemini 4 Hydrogen | Gerar código | Pequenas mudanças em propriedades do CSS |
| Acessibilidade | Gemini 4 Hydrogen | Gerar código |  |
| README | Gemini 4 Hydrogen e ChatGPT GPT-6 (OpenAI) | Ajuda na escrita da documentação | Ajuste de algumas explicações e decisões de arquitetura |
| Relatório de testes | ChatGPT GPT-6 (OpenAI) | Analisar e validar os erros que eu encontrei |  |
| Resultado do Quiz | Nano Banana 3 (Gemini) | Geração das imagens `achievement3.png` e `achievement2.png` |  |
