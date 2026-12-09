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