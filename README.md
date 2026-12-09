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