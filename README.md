# EduMind-Challenge
Repositório para desafio de bolsa no projeto EduMind

## 3. Relatório de Testes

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
