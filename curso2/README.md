Este projeto faz parte do curso DevOps: Administração, operação e monitoramento de sistemas - Nivelamento.

O objetivo deste projeto é praticar conceitos de lógica e interação com o usuário por meio de um jogo web.

## Sobre o app.js

O arquivo `app.js` implementa um jogo de "Número Secreto" com as seguintes funcionalidades:

- Gera um número secreto aleatório entre 1 e 10, sem repetir números já sorteados até que todos sejam utilizados.
- Permite ao usuário digitar palpites em um campo de input e verifica se o número está correto.
- Informa se o número digitado é maior ou menor que o número secreto.
- Conta o número de tentativas até o acerto.
- Exibe mensagens na tela e utiliza síntese de voz para acessibilidade.
- Permite reiniciar o jogo, sorteando um novo número e resetando as tentativas.

Principais funções:

- `exibirTextoNaTela(tag, texto)`: Exibe mensagens na tela e faz leitura em voz alta.
- `verificarChute()`: Verifica se o palpite está correto e atualiza as mensagens.
- `gerarNumeroAleatorio()`: Gera um número aleatório sem repetição.
- `limparCampo()`: Limpa o campo de input.
- `reiniciarJogo()`: Reinicia o jogo para uma nova rodada.

Principais arquivos e pastas:

- `index.html`: Estrutura da página principal.
- `app.js`: Lógica principal da aplicação (jogo do número secreto).
- `style.css`: Estilos visuais da interface.
- `img/`: Imagens e recursos gráficos utilizados no projeto.
