# Guia PokeIdle

Extensão gratuita e aberta para quem está começando no [pokeidle.io](https://pokeidle.io) e não quer ficar perdido.

- **O que fazer agora:** próximos passos, com um botão que destaca na tela onde clicar.
- **Onde caçar:** as melhores caças para o seu nível, e quando trocar.
- **Quanto falta:** metas de nível e de ouro, com previsão de data.
- **Seu ritmo:** XP e lucro por hora, e quanto tempo dura o estoque.
- **Temas:** claro, escuro e outros, com cores para ajustar.

## Nosso compromisso

**Este projeto sempre vai seguir as regras do jogo.**

- **Sem automação, de nenhum tipo.** Não clica, não compra, não captura e não joga por você.
- **Só lê a tela** e mostra dicas. Quem decide e joga é sempre você.
- **Se uma regra do jogo mudar**, o projeto muda junto. O que deixar de ser permitido sai.
- **Pedidos e códigos que quebrem as regras são recusados**, sem exceção.

## Instalar (Chrome, Edge ou Brave no computador)

1. Baixe o projeto (**Code > Download ZIP**) e extraia.
2. Abra `chrome://extensions` e ligue o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha a pasta `dist/extensao`.
4. Abra o jogo e ligue o **Modo Economia**. O painel aparece no lugar da cena.

Para tirar, remova a extensão em `chrome://extensions`.

## Enviar fichas (opcional)

Você pode ajudar a criar e melhorar ferramentas sobre o jogo enviando as fichas de pokémon que abrir. A opção vem **desmarcada**. Para ligar ou desligar, clique no ícone da extensão. Veja [o que é enviado](PRIVACIDADE.md).

## Pedir algo ou ajudar

- **Tem uma ideia ou achou um problema?** [Abra um pedido](https://github.com/VtVasconcelos/pokeidle-guia/issues/new/choose).
- **Quer mandar código?** PRs são bem-vindos. Leia antes as [regras](CONTRIBUINDO.md).
- **Quer falar comigo?** No jogo, procure por **`_victor`**.

## Para quem quer mexer

| Pasta | O que tem |
|---|---|
| `fonte/painel.js` | telas, temas e dicas |
| `fonte/calculo.js`, `contas.js` | conta das melhores caças e das previsões |
| `fonte/leitura.js`, `tela.js` | leitura da tela do jogo |
| `fonte/guia.js` | o destaque do "Mostrar onde" |
| `fonte/fichas.js` | leitura da ficha aberta |
| `extensao/` | a extensão e a permissão de envio |
| `servidor/fichas.sql` | tabela que recebe as fichas |

Com o [Node](https://nodejs.org) instalado, edite em `fonte/` ou `extensao/`, rode `node montar.mjs` e depois `node testes/envio.mjs`. A pasta `dist/` é gerada: não edite nela. A montagem **para com erro** se o painel ganhar algo que clique no jogo ou use a rede.

Os números de caça e as datas são estimativas. Se o jogo mudar, parte do painel pode falhar: [avise aqui](https://github.com/VtVasconcelos/pokeidle-guia/issues/new/choose) com uma foto, sem mostrar seu nick.

## Aviso

Projeto de fã, sem ligação com o pokeidle.io, Nintendo, Game Freak, Creatures ou The Pokémon Company. Nomes e imagens são dos seus donos; o painel usa as imagens que o próprio jogo carrega. As regras do jogo podem mudar: confira antes de usar.

O código está sob a licença [MIT](LICENSE).
