# ScaleX Pitch Studio

Apresentações em código, com identidade ScaleX Hub e direção de arte autoral. O site tem duas rotas:

- **`/`** — apresentação completa, com 20 slides, para o investidor ver com calma.
- **`/resumo/`** — pitch de 3 minutos para batalha de startups, com 10 slides (mais 2 extras) para clientes, parceiros e grandes empresas: uma tecnologia, duas frentes de mercado (revendedores e enterprise), um único propósito. Depois do fechamento há dois slides extras, fora dos 3 minutos, para usar só se sobrar tempo: o quadro da concorrência e os diferenciais da ScaleX. Sem valores financeiros nem captação.

Reordene slides, edite textos e ajuste cores e posições direto no navegador; o resultado é publicado em `content.json` (na completa) ou `resumo/content.json` (no resumo), no próprio repositório, e o GitHub Pages atualiza as duas rotas.

## Abrir agora

Extraia o ZIP e abra **index.html** no Chrome, Edge, Firefox ou Safari. A versão resumida fica em **resumo/index.html**. As apresentações estão prontas, com imagens e fontes incorporadas. Funcionam sem internet, sem instalação e sem servidor.

Use as setas para navegar, **F** para tela cheia e **G** para ver todos os slides. No celular, deslize entre slides ou abra **Leitura**. O índice **Slides** permite saltar para qualquer página e a ajuda **?** explica os controles. O botão no topo alterna entre **Resumo** e **Completa**.

## Acesso e senhas

O link público abre em uma tela de senha, com duas credenciais independentes:

- **Acesso à apresentação** — para investidores e parceiros.
- **Acesso ao estúdio** — para editar; sem ela, o botão **Editar** apenas abre o pedido de senha.

As duas rotas usam a mesma senha de apresentação. A liberação fica salva no navegador e vale para as duas. A liberação do estúdio vale para a sessão da aba. Use **?lock** no fim da URL ou **Bloquear apresentação** (na ajuda) para voltar à tela de senha.

Os QR Codes em `qr/` usam links com `?acesso=...` que abrem a apresentação sem pedir senha. Os links são estáticos e não expiram; o token fica em `src/gate.js` (`ACCESS_KEY`). Para revogar, troque o token e gere novos QR Codes. O fechamento das duas apresentações traz o QR Code da rodada (`assets/brand/qr-invest3.png`), que aponta para `https://invest3.scalexhub.ai/`.

As senhas são definidas como hashes SHA-256 em `src/gate.js`. Para trocar uma senha, gere o novo hash e substitua a constante correspondente. Como o GitHub Pages é estático, isso é uma **trava de interface**, não criptografia: o conteúdo continua no HTML e no repositório público. Para sigilo real, use um host com autenticação.

## Apresentar

- **← → / Page Up / Page Down / Espaço** navegam.
- **Mouse em tela cheia:** botão direito ou roda para baixo avança; botão esquerdo ou roda para cima volta (os botões laterais também funcionam). Links, botões e a barra inferior continuam normais.
- **Home / End** vão ao primeiro ou ao último slide.
- **F** ou **Tela cheia** abre a escolha do modo de apresentação; **G** abre a visão geral; **?** abre a ajuda.
- **Projetor duplicado:** a mesma imagem nas duas telas; o slide abre em tela cheia.
- **Projetor espelhado:** os slides abrem em outra janela, para arrastar ao projetor e colocar em tela cheia; a tela do apresentador mostra o cronômetro regressivo com o tempo limite definido, o slide atual, o próximo e a fala em letras grandes (a roda do mouse rola a fala com o cursor em qualquer ponto da tela; **A−/A+** ajustam o tamanho). No resumo, a fala aparece em tópicos curtos, com o tempo alvo de cada slide no topo, e o limite sugerido é de 3 minutos. O cronômetro começa ao sair do primeiro slide (**T** inicia ou pausa), fica âmbar no trecho final e vermelho ao estourar o tempo. As duas janelas navegam juntas. O navegador precisa permitir pop-ups do site.
- **Leitura** mostra o conteúdo do slide em formato de artigo, com as notas do apresentador.
- **PDF** (ou **P**) abre a exportação: um slide por página em 16:9, com opção de incluir as notas do apresentador. Na janela do navegador, escolha **Salvar como PDF**.
- **Uso do aporte** (na completa): passe o mouse, toque ou use Tab e Enter nas três frentes para detalhar a alocação.

A interface desaparece durante a apresentação em tela cheia e reaparece ao passar o mouse na parte inferior. Os slides têm entrada em camadas, contadores, gráficos animados, redes desenhadas e parallax sutil de acordo com o movimento do mouse. No resumo, o problema das dez ferramentas fragmentadas tem a solução correspondente logo em seguida: as ferramentas convergem para o símbolo e para a interface do ecossistema. As demais trocas usam foco, profundidade e uma varredura de luz; na passagem da fragmentação para a concorrência, as dez ferramentas convergem para o símbolo ScaleX antes de a leitura competitiva aparecer.

## Editar no navegador

A edição fica disponível nas duas rotas, cada uma com o próprio conteúdo: a completa publica em `content.json` e o resumo em `resumo/content.json`. Os textos do resumo são independentes dos da apresentação completa, mesmo quando a cena nasceu de um slide dela.

Abra a apresentação (completa ou resumo) e clique em **Editar** (ou pressione **E**). O estúdio abre ao lado do palco:

- **Textos** — clique em qualquer texto do slide e escreva. Os destaques visuais (gradientes, negritos, ícones) são preservados.
- **Aparência** — com um texto selecionado, o painel mostra cor, fundo, tamanho, peso, alinhamento e posição. Use **↑ ← ↓ →** para deslocar (Shift = 16px), **Arrastar** para mover com o mouse e **Limpar** para voltar ao estilo original. O painel pode ser minimizado pelo chevron.
- **Ordem** — arraste as linhas da lista ou use **↑ ↓**. A numeração dos slides e o índice acompanham a nova ordem.
- **Ver o slide inteiro** — o ícone de olho recolhe o estúdio sem sair da edição. O botão **Estúdio** traz o painel de volta.
- **Rascunho** — cada alteração fica salva automaticamente neste navegador (`localStorage`), mesmo sem internet. Nada é publicado até você clicar em **Publicar no site**.
- **Restaurar original** — volta todos os textos, estilos e a ordem ao conteúdo de `content.json`/código.

O botão **Publicar no site** grava o arquivo da rota aberta — `content.json` na apresentação completa e `resumo/content.json` no resumo — pelo GitHub. O GitHub Pages republica o link em cerca de um minuto. É necessário um **token fine-grained** do GitHub, criado em [github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens/new), com acesso somente a este repositório e permissão **Contents: Read and write**. O token fica salvo apenas neste navegador e nunca é gravado no repositório.

Na primeira vez, cole o token e clique em **Salvar e testar**. O estúdio mostra **GitHub · @seu-usuário** quando a conexão está válida. Depois disso, publicar é um clique em **Publicar no site** — o token não é pedido novamente neste navegador. Em outro dispositivo, conecte uma vez com o mesmo token.

Sem token, use **Baixar JSON** para exportar as alterações e **Importar** para carregá-las em outro navegador. O arquivo pode ser commitado manualmente no lugar de `content.json` (completa) ou `resumo/content.json` (resumo).

### Como o conteúdo é aplicado

- O site busca o `content.json` da própria rota ao abrir: `content.json` na completa e `resumo/content.json` no resumo. Se o arquivo não existir (ou a página for aberta direto por `file://`), usa o conteúdo embutido no HTML na hora do `npm run build`.
- A ordem guarda os ids dos slides (`slide-1` a `slide-12` na completa, `resumo-*` no resumo). Os textos são guardados por slide, no elemento editável, junto da marcação original — se um slide mudar no código, o texto antigo não é aplicado no lugar errado.
- Aparência fica em `styles`, por slide e por elemento: cor, fundo, tamanho, peso, alinhamento e deslocamento (x/y). São estilos aplicados por cima do CSS, sem alterar o layout original.
- O rascunho local é separado por rota (`scalex.content.draft` na completa e `scalex.content.draft.resumo` no resumo), assim como a referência do que já foi publicado. Editar uma apresentação não interfere na outra.
- Para conferir o site publicado, abra [victormdeiros.github.io/Studio_Pitch_Scalex_Hub](https://victormdeiros.github.io/Studio_Pitch_Scalex_Hub/). A versão resumida fica em [/resumo/](https://victormdeiros.github.io/Studio_Pitch_Scalex_Hub/resumo/). Se o navegador tiver um rascunho local, use **Descartar rascunho local** (na configuração de publicação) para ver a versão publicada.

## Editar o projeto como código

A base é **JavaScript modular + CSS**, com HTML/SVG nos elementos visuais. Não há framework, dependência npm ou serviço externo. Com Node.js 18 ou superior:

```sh
npm run build
```

Isso gera novamente **index.html** e **resumo/index.html**, com todos os recursos locais incorporados. Não é necessário executar `npm install`.

Para apresentar por um servidor local:

```sh
npm run dev
```

Abra **http://localhost:4173**. Depois de alterar o código, execute `npm run build` e recarregue a página. O comando de desenvolvimento não inclui atualização automática.

Para gerar o PDF sem abrir o navegador:

```sh
npm run pdf
```

O arquivo sai em **dist/ScaleX-Hub-Apresentacao.pdf**, com os 20 slides em 16:9 e os fundos preservados. Use `npm run pdf -- --deck=resumo` para gerar o pitch resumido, `npm run pdf -- --all` para os dois, `npm run pdf -- --notes` para acrescentar as notas do apresentador ou `npm run pdf -- --out=caminho/arquivo.pdf` para escolher o destino. O comando usa um Chrome/Chromium instalado; se necessário, aponte o executável em `CHROME_PATH`.

## Onde mexer

| Arquivo | O que controla |
| --- | --- |
| `src/slides/` | Conteúdo, HTML, animações de entrada e notas de cada slide |
| `src/deck.mjs` | Sequência padrão da apresentação completa (usada quando `content.json` não define outra) |
| `src/decks.mjs` | Rotas, títulos e sequência do pitch resumido |
| `src/slides-resumo.mjs` | Sequência do pitch resumido |
| `src/slides-resumo/` | Cenas próprias do pitch resumido |
| `src/styles/resumo.css`, `src/resumo-presenter.js` | Estilos e painel do apresentador (fala em tópicos) exclusivos do resumo; entram só em `resumo/index.html` |
| `src/styles/theme.css` | Direção de arte: paleta, tipografia, atmosfera, layouts e animações de cada cena |
| `src/styles/base.css` | Palco, chrome, navegação, leitura, responsividade e impressão |
| `src/runtime.js` | Navegação, transições, contadores, parallax, leitura, atalhos e aplicação do `content.json` |
| `src/editor.js` | Estúdio: textos, aparência, reordenação, rascunho e publicação no GitHub |
| `src/styles/editor.css` | Painel do estúdio, realce dos textos editáveis, controles de aparência e diálogo de publicação |
| `content.json` | Ordem, textos e estilos publicados pelo estúdio na apresentação completa |
| `resumo/content.json` | Ordem, textos e estilos publicados pelo estúdio no pitch resumido |
| `src/shell.html` | Estrutura da interface |
| `scripts/export-pdf.mjs` | Exportação automatizada em PDF (`npm run pdf`) |
| `src/components.mjs` | Utilitário compartilhado de escape de HTML |
| `assets/brand/` | Os quatro arquivos originais do kit de identidade visual |
| `assets/fonts/` | Manrope regular e negrito extraídas da apresentação original |
| `original-reference.json` | Conteúdo original para conferência, incluindo todas as notas |

Cada módulo exporta `id`, `title`, `theme`, `number`, `notes` e `html`. O palco é **1280 × 720** e se ajusta à tela. As classes de animação são `rv` (entrada em camadas) e `rv-soft` (fade); a ordem é controlada por `style="--d:n"`. Ao regerar o `index.html`, o conteúdo publicado é embutido como reserva para uso offline; o site continua lendo o `content.json` mais recente.

Exemplo de ajuste em um slide:

```js
<p class="lead rv" style="--d:2">Seu novo texto.</p>
```

Para vídeos ou outros recursos, use arquivos locais em `assets/`. O gerador incorpora PNG, JPEG, WebP, SVG, TTF, WOFF2 e MP4. Recursos remotos dependem de internet.

## Direção visual

O sistema combina azul profundo, violeta e ciano, tipografia grande com tracking negativo, hairlines, auroras lentas e malha técnica. Cada slide tem composição própria: jornada comercial, constelação de ferramentas, fluxo de automação, funil de mercado, gráfico de barras, cronograma comparativo, frentes de capital e fechamento cinematográfico. Os ícones são lineares, corporativos e usam um sprite SVG único; aparecem em kickers, módulos, métricas e etapas do funil, sem competir com o texto.

A abertura foi desdobrada em capa, um slide sobre os dois públicos (revendedores e empresas finais), um slide da oferta white-label e uma visão da jornada comercial, com sete etapas, o núcleo de agentes de IA, multicanais e ecossistema integrado. O posicionamento de plataforma ficou nas notas do slide; os concorrentes diretos e indiretos foram unificados em um slide, e o mercado apresenta TAM, SAM e SOM diretos e indiretos, além do upsell do cliente do cliente. O SOM inicial foi alinhado ao cálculo de 0,5%–1% do SAM, resultando em 130–260 clientes. O detalhamento de módulos ficou nas notas do resumo. A concorrência entrou depois do slide de infraestrutura, com diretos, indiretos e a oportunidade de mercado (83% no Brasil e 80% na UE ainda sem IA). Em seguida, um slide de diferenciais fecha a camada de produto e os recursos com potencial de patente. O mercado ganhou dois slides: cliente direto (TAM 422.269, SAM 259.108, SOM 6.430 parceiros no Nordeste até 2029) e cliente indireto (TAM 25.774.457, SAM 1.324.850 no Nordeste, SOM 254.371 empresas finais até 2029), com fontes e ressalvas metodológicas. Entre a fragmentação e a concorrência entrou um slide sobre a falta de infraestrutura como serviço e a fragilidade dos fluxos de automação por nós. O slide de vendas reúne o resultado histórico de 2025, o ticket recorrente comparativo, o que já foi entregue e a virada de agência para plataforma. A rodada propõe R$ 300 mil por 10%, com valuations implícitos de R$ 2,7 milhões pré-money e R$ 3 milhões pós-money. O kit não contém manual, fontes ou versões vetoriais; as fontes vieram do PowerPoint e os acabamentos adicionais são parte da direção de arte deste projeto.

## Revisão financeira — PDF corrigido

As duas versões usam `ScaleX_Hub_Pitch_Corrigido.pdf` como referência financeira. Os dados compartilhados ficam em `src/financials.mjs` e os gráficos em `src/financial-components.mjs`. A completa tem 20 slides; o resumo tem 18 e concentra as informações financeiras nos slides 14–17. O roteiro falado do resumo soma cerca de 300 segundos; notas de conferência e apoio para perguntas ficam separadas, fora desse tempo.

- Rodada proposta: R$ 300 mil por 10% pós-investimento; valuation implícito de R$ 2,7 mi pré e R$ 3,0 mi pós. As referências diferentes da planilha estão documentadas nas notas.
- Seis meses: R$ 243,6 mil recorrentes e R$ 56,4 mil pontuais. Operação R$ 188 mil; comercial e marketing R$ 77 mil; enterprise R$ 35 mil. Founder full-time integra operação; não é uma quarta frente. Não há contingência no orçamento.
- Projeções bootstrap: EBITDA de 2027 de R$ 355.625,10 pela base trimestral. A série anual pré-money registra R$ 408.968,80, base distinta e pendente de conciliação; o pós-money anual é R$ 497.875,10. A série cresce cerca de 20% a.a., apesar da premissa declarada de 15%.
- “FAT BOM” é usado no resumo como faturamento trimestral de planejamento, conforme solicitado; não é classificado como MRR. Periodicidades de ticket e churn permanecem pendentes. Valores do PDF foram preservados sem recalcular margens sobre bases indefinidas.
- Aquisição: 31 vendas outbound e 26 inbound projetadas em Q4/26–Q4/27. Vendas brutas não equivalem à carteira ativa. CAC/LTV monetário pendentes; custos dos funis não são somados novamente ao aporte.
- Prazo da meta: 15 → 6 meses, redução de 60%. A promessa de dobrar faturamento e o simulador antigo foram substituídos por projeções do PDF.
- Dividendos: simulação-base com payback em 2033, sujeita às hipóteses do PDF. 2032–2033 são extrapolações; não há promessa de retorno ou política de payout aprovada.

O histórico de 2025 já existente na completa foi mantido como informação interna reportada, sem atribuir comprovação ao novo PDF. Os números de 2026 e de carteira ativa que não constam na revisão financeira não são reutilizados como projeções. O detalhamento de orçamento, unit economics, divergências e sensibilidade de retorno fica nas notas, acessíveis em Leitura e na exportação com notas.

## Roteiro do resumo — reestruturação do pitch

O resumo segue a narrativa falada, um slide por pergunta, só com frases de impacto; a explicação fica nas notas (**Leitura**):

1. Capa, com a apresentação do fundador.
2. O que somos hoje.
3. Origem: +70 empresas atendidas em 2024–2025 e o propósito de centralizar, automatizar e humanizar.
4. O problema descoberto: escalávamos trabalho, não tecnologia.
5. A virada: matamos um modelo de negócio para gerar um novo.
6. Problema 1: a complexidade da automação convencional.
7. Problema 2: ferramentas fragmentadas, custos multiplicados.
8. Solução 1: da complexidade ao simples ato de ativar.
9. Solução 2: uma única plataforma, mais eficiência e adesão.
10. Mudança estratégica: plataforma para quem implementa e revende automação.
11. O parceiro como protagonista: empresas que revendem automação de atendimento.
12. Mercado: TAM, SAM e SOM, com o SOM do Nordeste em destaque; Porto Digital, pré-aceleração e os 17% de adoção de IA.
13. Concorrência: demanda validada e comparação por capacidade.
14. Tração: 2024, 2025 e 2026, com os 10 clientes que validaram o MVP.
15. Projeções: a base construída com capital próprio e o EBITDA projetado.
16. Capital para antecipar crescimento: a pedida (R$ 300 mil por 10%), as três projeções e o smart money esperado.
17. Destinação: Comercial e Marketing, Operação e Adequação para entrada no mercado Enterprise.
18. Encerramento: "vai ter dono. A pergunta é: quem?".

A transição de arrancada acontece na passagem do slide 15 para o 16. A numeração dos slides segue a posição em `src/slides-resumo.mjs`.

As premissas informadas pelo fundador ficam em `src/pitch-premises.mjs`; percentuais e valores da destinação vêm de `src/financials.mjs`, sem novas estimativas. A memória de cálculo do payback e a política de distribuição de dividendos não foram fornecidas; o slide 16 apresenta a estimativa como projeção da gestão.

Esta revisão do resumo não altera o conteúdo da apresentação completa.
