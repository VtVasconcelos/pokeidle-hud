# Privacidade

O painel guarda metas, tema e histórico **no seu navegador**. **A extensão não envia nada sobre você, sua conta ou seus pokémon.**

## Quantos estão com o HUD aberto

Embaixo dos onlines do jogo aparece quantas pessoas estão com a extensão aberta. Para contar, ela manda um aviso a cada 5 minutos enquanto o jogo está aberto.

- **O que vai:** só um número sorteado, que muda quando você fecha o navegador. Não vai nick, conta, pokémon nem nada do jogo.
- **O que fica guardado:** esse número e a hora do último aviso. Passados 12 minutos sem aviso, ele sai da conta e é apagado no próximo aviso de qualquer pessoa.
- **Quem recebe:** um banco de dados do projeto, no Supabase. Como em qualquer visita, o serviço vê o seu IP; nós não o guardamos junto com o número.
- **Como desligar:** no jogo, abra **Configurações** > **Tema** e escolha **Não** em "Contar quem está com o HUD". Nada mais é enviado, e a linha some.

## O que ela busca

Para mostrar gemas em reais, a extensão consulta a cotação pública do dólar (AwesomeAPI) no máximo uma vez por hora. O pedido não leva nada sobre você ou sua conta; o site vê apenas o seu IP, como em qualquer visita.

Para avisar de versão nova, a extensão instalada por arquivo pergunta ao GitHub qual é a última, no máximo uma vez por dia. Também não leva nada sobre você: o GitHub vê apenas o seu IP. Ela só avisa, não baixa nem troca nada sozinha. A instalada pela loja não faz essa pergunta: quem atualiza é o navegador.

Para desenhar a cena nova, a extensão lê o arquivo do mapa no próprio pokeidle.io, o mesmo que o jogo já carrega. Ela só lê, e o pedido não leva nada sobre você.

## Versões antigas

Até a 0.6.9 existia um envio de dados opcional, que vinha desligado. Ele foi **retirado por completo**, mesmo para quem tinha ligado. A contagem de cima é outra coisa e não usa nada dele.

Enviou dados numa versão antiga e quer apagar? Fale com **`_victor`** no jogo.
