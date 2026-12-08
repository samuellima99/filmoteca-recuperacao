# Recuperação - Programação Web II - PWEB II

**App: Filmoteca** - o mesmo app da prova, com algumas novidades: busca também pelo título em japonês, botões para ordenar os filmes, um ✓ para marcar o filme como assistido na "Minha lista" e uma etiqueta que diz o tamanho da maratona. Os dados vêm da [Studio Ghibli API](https://ghibliapi.vercel.app/films) (gratuita, sem chave).

**Em dupla** · **Duração:** 1h30 · **5 questões** · cada questão vale **2,0 pontos**

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. É preciso ter o Node.js 20.9 ou mais novo.

### Sem internet

Se a internet ou a API não estiverem funcionando, troque `USE_MOCK` para `true` em `src/api.ts`. O app passa a usar os dados salvos em `src/mock.ts` e as imagens das pastas `public/posters` e `public/banners`, e funciona sem internet.

### Onde aparecem os erros

- **na própria página**: o botão vermelho **"Issues"** no canto inferior esquerdo abre a janela de erros do Next.js;
- **no console do navegador**: F12 → aba Console;
- **no terminal** onde o `npm run dev` está rodando.

## O que mudou desde a prova

As 5 questões da prova já estão resolvidas neste código. Além disso:

- O card mostra o título japonês (em itálico) embaixo do título em inglês, e a busca procura nos dois. Quem decide se um filme combina com a busca é a função `matchesSearch`, em `src/utils.ts`.
- Acima dos cards ficam os botões **"Ordenar por"** (`SortOptions`). Quem ordena a lista é a função `sortMovies`, em `src/utils.ts`.
- Na "Minha lista", o botão **✓** marca o filme como assistido. Cada filme da lista é um `FavoriteMovie`: o mesmo `Movie` de antes, com o campo `watched` (`true` ou `false`).
- Embaixo da Maratona aparece uma etiqueta colorida (`MarathonTag`).
- O título da aba do navegador mostra quantos filmes há na "Minha lista": `(3) Filmoteca`.

## Estrutura

As telas seguem MVVM: cada tela tem uma View (`*Screen.tsx`) e um ViewModel (`use*ViewModel.ts`) com o estado e a lógica.

```
src/app/page.tsx                           -> página "/": busca os filmes no servidor e mostra a MoviesScreen
src/api.ts                                 -> Model: tipos (Movie, FavoriteMovie) e busca dos dados
src/mock.ts                                -> dados salvos dos 22 filmes (não altere)
src/utils.ts                               -> duração, diretores, busca, ordenação e cores
src/modules/movies/MoviesScreen.tsx        -> View da lista (busca, filtro, ordenação, cards e "Minha lista")
src/modules/movies/useMoviesViewModel.ts   -> ViewModel da lista
src/modules/movie/MovieScreen.tsx          -> View da janela de detalhes
src/modules/movie/useMovieViewModel.ts     -> ViewModel da janela
src/components/MovieCard.tsx               -> card de um filme
src/components/ScoreBadge.tsx              -> etiqueta colorida com a nota do filme
src/components/DirectorFilter.tsx          -> botões do filtro por diretor
src/components/SortOptions.tsx             -> botões "Ordenar por" (novo)
src/components/FavoriteList.tsx            -> painel "Minha lista"
src/components/MarathonTag.tsx             -> etiqueta embaixo da Maratona (novo)
src/components/Modal.tsx                   -> janela por cima da lista
```

Cada componente tem o seu arquivo `.module.css`, com as classes já prontas.

## Regras

- Não altere `src/mock.ts`.
- Não instale bibliotecas.
- Não renomeie arquivos, pastas, funções ou componentes.
- Não é preciso alterar os arquivos `.css`: todas as classes usadas nas questões já existem.
- As questões são independentes: dá para fazer em qualquer ordem.
- No final, o app deve abrir sem erros e sem avisos na página, no console do navegador e no terminal.

## Entrega

A dupla entrega um código só, em uma branch com o nome dos dois: `recuperacao/nome1-nome2` (ex.: `recuperacao/ana-bruno`).

---

## Parte 1 - Corrigir erros

Encontre a causa de cada problema e corrija.

### Questão 01 - Busca pelo título japonês não acha nada

Ao digitar `chihiro` (de _Sen to Chihiro no kamikakushi_, o título japonês de Spirited Away), nenhum filme aparece. Com `Castle`, o contador também mostra **0 filmes**. Mas `Totoro` funciona.

A busca deve achar o filme pelo título em inglês e também pelo título japonês, sem diferenciar maiúsculas de minúsculas.

Esperado:

- `Castle` → **2 filmes** (Castle in the Sky e Howl's Moving Castle);
- `shiro` → **2 filmes**, os mesmos (_shiro_ quer dizer castelo);
- `chihiro` → **1 filme** (Spirited Away);
- `MAJO` → **2 filmes** (Kiki's Delivery Service e Earwig and the Witch);
- `Totoro` → **1 filme**; busca vazia → **22 filmes**.

Dica: por que `Totoro` funciona e `Castle` não? Compare os dois títulos de My Neighbor Totoro com os dois títulos de Castle in the Sky.

### Questão 02 - ✓ "Assistido" não marca na hora

Na "Minha lista", ao clicar no ✓ de um filme, nada muda. Mas, ao digitar qualquer letra na busca, o filme aparece marcado de repente.

Faça o filme ficar marcado (e desmarcado) na hora do clique. Como foi visto em aula, não altere o array nem os objetos que estão no estado: crie novos.

Esperado: com **My Neighbor Totoro**, **Spirited Away** e **Kiki's Delivery Service** na "Minha lista", clique no ✓ de **Spirited Away**. Na hora, o ✓ fica verde, o título fica riscado e a lista mostra **✓ 1 de 3 assistidos**. Clicar de novo desmarca: **✓ 0 de 3 assistidos**.

Dica: lembre da Questão 02 da prova. O `toggleFavorite`, logo acima, já cria um objeto novo quando põe um filme na lista: `{ ...movie, watched: false }`.

### Questão 03 - Título da aba atualiza a cada letra digitada

O título da aba mostra quantos filmes há na "Minha lista" e está certo. O problema é que o console mostra `Atualizando o título da aba` a cada letra digitada na busca, a cada clique em um filtro e a cada filme aberto.

Faça o efeito rodar só quando o número de filmes da "Minha lista" mudar.

Esperado: ao digitar `castle` na busca e clicar nos filtros, o log **não** aparece. Ao clicar no ♡ de um filme, o log aparece **1 vez** e a aba mostra **(1) Filmoteca**. Com 3 filmes, **(3) Filmoteca**. Ao tirar todos, **Filmoteca**.

Observação: ao abrir a página, `Atualizando o título da aba` aparecer **2 vezes** é normal no modo de desenvolvimento. O React roda os efeitos duas vezes de propósito.

Dica: lembre da Questão 03 da prova. Desta vez, qual valor o efeito precisa acompanhar?

---

## Parte 2 - Criar componentes

Procure os comentários `// TODO Questão NN` no código. Hoje cada componente retorna `null`. As classes CSS de cada um já estão prontas no `.module.css` ao lado dele.

### Questão 04 - Componente MarathonTag (`src/components/MarathonTag.tsx`)

Embaixo da Maratona, na "Minha lista", falta a etiqueta que diz se dá para ver tudo hoje. O componente recebe `minutes` (o tempo total da lista, ex.: `312`) e já é usado no `FavoriteList`. Mostre um `<span>` com:

- a classe `styles.tag`;
- o texto da tabela (o CSS já coloca a pipoca 🍿 antes);
- a cor de fundo da tabela, com as cores de `MARATHON_COLORS` (já importado de `@/utils`):

| Tempo total | Texto | Cor |
|---|---|---|
| até 3h (180 min ou menos) | `Dá para ver hoje` | `MARATHON_COLORS.short` (verde) |
| de 3h01 a 6h (181 a 360 min) | `Programa de fim de semana` | `MARATHON_COLORS.medium` (laranja) |
| mais de 6h (mais de 360 min) | `Maratona de férias` | `MARATHON_COLORS.long` (roxo) |

Esperado:

- My Neighbor Totoro → Maratona **1h 26min**, **Dá para ver hoje** em verde;
- \+ Arrietty → **3h**, ainda **Dá para ver hoje** em verde (3h exatas ficam na primeira faixa);
- \+ Spirited Away → **5h 4min**, **Programa de fim de semana** em laranja;
- só Castle in the Sky + Princess Mononoke + Kiki's Delivery Service → **6h**, ainda em laranja;
- \+ My Neighbor Totoro → **7h 26min**, **Maratona de férias** em roxo.

Dica: o texto e a cor mudam juntos. Escolha os dois no mesmo `if`.

### Questão 05 - Componente SortOptions (`src/components/SortOptions.tsx`)

Os botões "Ordenar por" não aparecem acima dos cards. O componente recebe:

- `options`: a lista de opções. Cada opção é um **objeto** com `value` e `label`: `[{ value: "year", label: "Lançamento" }, { value: "title", label: "Título" }, ...]` (veja `SORT_OPTIONS` em `src/utils.ts`);
- `selected`: o `value` da opção escolhida (começa em `"year"`);
- `onSelect`: a função que escolhe uma opção (ex.: `onSelect("score")`).

Dentro de um `<div>` com a classe `styles.sort`, mostre:

- um `<span>` com a classe `styles.label` e o texto `Ordenar por`;
- um botão para cada opção, com o `label` da opção, que chama `onSelect` com o `value` dessa opção.

O botão escolhido usa a classe `styles.optionActive` (verde). Os outros usam `styles.option`.

Esperado: **Nota** → o primeiro card é **Only Yesterday** (★ 100%); **Duração** → **The Cat Returns** (1h 15min); **Título** → **Arrietty**; **Lançamento** → **Castle in the Sky** (1986). O botão clicado fica verde. A ordenação funciona junto com o filtro: Isao Takahata + Nota → Only Yesterday, The Tale of the Princess Kaguya, Grave of the Fireflies, Pom Poko e My Neighbors the Yamadas. Sem o aviso _"Each child in a list should have a unique "key" prop"_.

Dica: cada opção é um objeto. Qual campo aparece na tela, qual serve de `key` e qual vai para o `onSelect`?
