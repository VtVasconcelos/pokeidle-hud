# Privacidade

O painel guarda metas, tema e histórico **no seu navegador**. Nada disso sai do computador.

Para mostrar gemas em reais, a extensão consulta a cotação pública do dólar (AwesomeAPI) no máximo uma vez por hora. O pedido não leva nada sobre você ou sua conta; o site vê apenas o seu IP, como em qualquer visita.

Para avisar de versão nova, a extensão instalada por arquivo pergunta ao GitHub qual é a última, no máximo uma vez por dia. Também não leva nada sobre você: o GitHub vê apenas o seu IP. Ela só avisa, não baixa nem troca nada sozinha. A instalada pela loja não faz essa pergunta: quem atualiza é o navegador.

## Envio de fichas

A opção vem desmarcada. Ligada, a extensão envia cada ficha de pokémon que você abrir:

- identidade do pokémon (o número #)
- espécie e nível
- os 6 IVs, qualidade e potência
- se é shiny

**Para que serve:** criar e melhorar ferramentas sobre o jogo.

**O que você precisa saber:** o número # é único. Quem encontrar esse pokémon no jogo pode ligar a ficha a você. O servidor também vê o IP de quem envia, como em qualquer site; a tabela de fichas não o guarda.

**Parar:** desligue no ícone da extensão. Para apagar uma ficha já enviada, abra uma *issue* com o número # do pokémon.

**Onde fica:** num banco do projeto no Supabase, em São Paulo. A extensão só consegue gravar fichas: não lê nem apaga as de ninguém.
