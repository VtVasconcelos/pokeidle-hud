# Privacidade

O painel guarda metas, tema e histórico **no seu navegador**. Nada disso sai do computador.

Para mostrar gemas em reais, a extensão consulta a cotação pública do dólar (AwesomeAPI) no máximo uma vez por hora. O pedido não leva nada sobre você ou sua conta; o site vê apenas o seu IP, como em qualquer visita.

Para avisar de versão nova, a extensão instalada por arquivo pergunta ao GitHub qual é a última, no máximo uma vez por dia. Também não leva nada sobre você: o GitHub vê apenas o seu IP. Ela só avisa, não baixa nem troca nada sozinha. A instalada pela loja não faz essa pergunta: quem atualiza é o navegador.

Para desenhar a cena nova, a extensão lê o arquivo do mapa no próprio pokeidle.io, o mesmo que o jogo já carrega. Ela só lê, e o pedido não leva nada sobre você.

## Envio de dados (opcional)

São duas opções separadas. As duas vêm desmarcadas, e nada é enviado enquanto você não marcar.

### 1. Fichas que você abrir

- identidade do pokémon (o número #)
- espécie e nível
- os 6 IVs, qualidade e potência
- se é shiny
- um código sorteado no seu navegador, que serve para você poder apagar depois

Vale para qualquer ficha aberta, sua ou de outra pessoa. A de outra pessoa vai sem dono.

### 2. Sua equipe e quais pokémon são seus

- os pokémon da sua equipe: os dados acima, mais tipos, se é mega, golpe especial e refino
- o lugar de cada um no tabuleiro, quando você abrir essa tela
- um código feito com o seu nome no jogo, na equipe e nas fichas dos seus pokémon

Da equipe fica guardada só a última versão: cada envio substitui o anterior.

**Sobre o código do nome:** não enviamos o nome, mas quem já sabe o nome consegue conferir o código. Ou seja, **isso não é anônimo**: trate como um dado seu.

## Para que serve

Criar e melhorar ferramentas sobre o jogo.

## O que você precisa saber

- O número # é único. Quem encontrar esse pokémon no jogo pode ligar a ficha a você, mesmo só com a opção 1.
- O servidor vê o IP de quem envia, como em qualquer site. As tabelas não o guardam.
- **Onde fica:** num banco do projeto no Supabase, em São Paulo. Só quem cuida do projeto lê. A extensão grava e, com o segredo do seu navegador, troca ou apaga o que você mesmo enviou. Ela não lê nem apaga nada de outra pessoa.
- **Por quanto tempo:** até você apagar.

## Parar ou apagar

Clique no ícone da extensão.

- **Parar:** desmarque a opção. O que já foi enviado continua guardado.
- **Apagar meus dados:** apaga as fichas e as equipes enviadas por este navegador e desliga o envio.

Apague **antes** de remover a extensão ou limpar os dados do navegador: o segredo que permite apagar fica só ali. Se você usa mais de um navegador, apague em cada um.

Fichas enviadas pela versão antiga não têm esse segredo. Para apagar uma delas, abra uma *issue* com o número # do pokémon.

**Já tinha ligado o envio antes?** Continua indo só o que o aviso antigo dizia, até você marcar as opções de novo.
