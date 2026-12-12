# Site e blog automatizado para advogado

Site estático (Astro) com blog gerado automaticamente por IA, travas de conformidade com o Provimento 205/2021 da OAB, imagens para Instagram e publicação gratuita no GitHub Pages.

> Conteúdo gerado por IA é publicado em nome do advogado. O art. 1º, § 1º, do Provimento 205/2021 atribui a ele a responsabilidade pela veracidade; a Recomendação 001/2024 do CFOAB pede supervisão humana. As travas automáticas reduzem o risco, mas não o eliminam. Leia cada artigo no dia da publicação. Para exigir aprovação antes de publicar, veja "Modo com revisão".

## O que está incluído

| Pasta ou arquivo | Função |
|---|---|
| `site.config.mjs` | **Único arquivo a preencher**: nome, OAB, WhatsApp, e-mail, redes, áreas de atuação e FAQ de cada área |
| `src/pages/` | Páginas: início, áreas, artigos, sobre, contato, privacidade |
| `src/content/blog/` | Artigos em Markdown (gerados ou escritos à mão) |
| `conteudo/fila.json` | Fila editorial: 60 temas; o robô pega o primeiro `pendente` |
| `conteudo/termos-vedados.json` | Expressões que bloqueiam a publicação (honorários, promessa de resultado, "especialista", jurisprudência etc.) |
| `conteudo/leis.json` | Leis que o robô pode citar; os artigos citados são conferidos contra o texto do Planalto |
| `scripts/gerar-artigo.mjs` | Gera o artigo com a API da Anthropic, aplica as travas e o revisor de IA |
| `scripts/validar-artigo.mjs` | Travas: frontmatter, 700 palavras, 3 subtítulos, link interno, termos vedados, artigos de lei |
| `scripts/gerar-social.mjs` | Carrossel de 5 lâminas (1080×1080), legenda, roteiro de story e capa do artigo |
| `scripts/testar-travas.mjs` | Testes das travas (`npm test`) |
| `scripts/resumo-semanal.mjs` | Resumo dos artigos da semana para a issue de sexta |
| `.github/workflows/resumo-semanal.yml` | Sextas, 18h: abre a issue com o resumo |
| `kit/` | Triagem, respostas rápidas, proposta, rede de indicação, avaliação, 36 legendas, Ads e caixinhas, planilha CRM (.xlsx) |
| `.github/workflows/deploy.yml` | Publica o site no GitHub Pages a cada push na `main` |
| `.github/workflows/conteudo.yml` | Terças e sextas, 8h de Brasília: gera, confere, publica artigo e imagens |
| `social/` | Saída das imagens e legendas, por data e artigo |
| `conteudo/rejeitados/` e `conteudo/relatorios/` | Artigos barrados pelas travas e o relatório de cada execução |

## Passo a passo para colocar no ar

### 1. Preencher os dados

Edite `site.config.mjs`: `nome`, `oab`, `whatsapp` (só dígitos, com 55), `email`, `instagram`, `linkedin`, `cidade`. Revise o texto das áreas e das perguntas frequentes. Edite também `src/pages/sobre.astro` (formação e forma de trabalho, sem "especialista" e sem autoelogio).

### 2. Criar o repositório no GitHub

1. Crie um repositório **privado** chamado `advogado-site` na sua conta.
2. Envie os arquivos desta pasta (sem `node_modules` e `dist`):

```bash
git init && git add -A && git commit -m "site inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/advogado-site.git
git push -u origin main
```

### 3. Ligar o GitHub Pages

Settings → Pages → Source: **GitHub Actions**. O workflow `deploy.yml` publica em `https://advogadosvev.github.io/advogado-site`.

Atenção: em conta gratuita do GitHub, o Pages só funciona em repositório **público**. O código não contém nada sigiloso (a chave da API fica nos Secrets, nunca no código). Se o repositório for privado, torne-o público em Settings → General → Danger Zone → Change visibility, ou assine o GitHub Pro.

Sem domínio próprio, `site.config.mjs` já está com `url: 'https://advogadosvev.github.io/advogado-site'` e `base: '/advogado-site'`.

### 4. Domínio próprio (recomendado, cerca de R$ 40 por ano)

1. Registre `seunome.adv.br` no Registro.br (o `.adv.br` exige número da OAB).
2. No DNS, crie um `CNAME` de `www` para `SEU-USUARIO.github.io` e os registros `A` da raiz apontando para os IPs do GitHub Pages (documentados em docs.github.com → "Managing a custom domain").
3. Settings → Pages → Custom domain: `www.seunome.adv.br`; marque "Enforce HTTPS".
4. Em `site.config.mjs`: `url: 'https://www.seunome.adv.br'` e `base: ''`.
5. Nota: o `.adv.br` é registrado em nome de advogado inscrito; o nome do escritório só pode aparecer em publicidade se a sociedade estiver registrada na OAB (Prov. 112/2006).

### 5. Cadastrar a chave da API (o robô de conteúdo)

1. Crie uma chave em console.anthropic.com (cartão de crédito; custo estimado de R$ 10 a 30 por mês para 8 a 10 artigos).
2. Settings → Secrets and variables → Actions → New repository secret: nome `ANTHROPIC_API_KEY`, valor = a chave. Nunca coloque a chave em arquivo do repositório.

### 6. Testar uma geração manual

Actions → "Gerar artigo (automático)" → Run workflow. Sem preencher nada, o robô usa o próximo tema da fila. Com "tema" e "area" preenchidos, gera um tema livre. Em cerca de 5 minutos o artigo aparece no site e as imagens em `social/AAAA-MM-DD-slug/`.

### 7. Google Search Console e Google Business Profile

- search.google.com/search-console → adicionar propriedade (domínio) → enviar o sitemap `https://SEU-SITE/sitemap-index.xml`.
- business.google.com → criar a ficha com a razão social registrada na OAB, categoria "Advogado", endereço ou área de atendimento, telefone, site, horário. Sem "especialista", sem preços.

## Rotina semanal do advogado

- **Terça e sexta, de manhã**: ler o artigo publicado. Se houver erro, apague o arquivo em `src/content/blog/` (ou corrija) e faça commit; o site é republicado sozinho.
- Baixar as 5 lâminas em `social/` do dia, publicar no Instagram com `legenda.txt`; gravar o story com `stories.txt`.
- Publicar o link do artigo como post no Google Business Profile.

## Resumo semanal

Toda sexta às 18h o workflow "Resumo semanal dos artigos" abre uma issue com 5 linhas por artigo da semana (nota por item do revisor, pontos a conferir). Leitura de 2 minutos; para despublicar, apague o arquivo do artigo e faça commit.

## Modo com revisão (opcional)

Settings → Secrets and variables → Actions → **Variables** → New repository variable: nome `REVISAO_MANUAL`, valor `true`. A partir daí o robô não publica: abre um pull request "Revisar artigo: ..." para você ler e aprovar (botão "Merge"). Para voltar à publicação automática, apague a variável ou mude para `false`.

## Como funcionam as travas

1. O prompt proíbe jurisprudência, honorários, promessa de resultado, "especialista" e qualquer lei fora de `conteudo/leis.json`.
2. `validar-artigo.mjs` rejeita o texto se encontrar termo vedado, menos de 700 palavras, menos de 3 subtítulos, falta de link interno ou citação de artigo de lei inexistente (conferido contra o texto baixado do Planalto; se o download falhar, usa a cópia em `conteudo/leis-locais/`).
3. Um segundo modelo (`claude-opus-5-5`, variável `MODELO_REVISOR`) revisa o artigo com checklist de 8 itens (lei correta, prazos, sem jurisprudência, sem dado inventado, sem promessa/preço/caso, clareza, SEO, CTA); qualquer item jurídico abaixo de 8 rejeita.
4. Rejeitado: vai para `conteudo/rejeitados/`, o relatório para `conteudo/relatorios/` e o robô abre uma issue no repositório. Nada é publicado.
5. Todo artigo traz autor com OAB, data, aviso de conteúdo informativo e dados estruturados (Article, FAQPage, BreadcrumbList).


## Páginas locais, posts de lançamento e perfis (Rodada 3)

- **Páginas locais** (`conteudo/locais.json` → `/advogado-de-familia-em-brasilia`, `/advogado-de-familia-em-goiania`, `/advogado-servidor-publico-brasilia`): landing por cidade com FAQ e schema LegalService/areaServed. Para criar outra cidade, copie um item do JSON e troque slug, cidade, texto e FAQ.
- **Posts de lançamento** (`conteudo/lancamento.json` → `npm run lancamento`): 9 carrosséis prontos em `social/lancamento/`, com legenda. Publicar um a cada dois dias, na ordem.
- **Perfis prontos** (`kit/09-perfis-e-bios.md`): Google Business Profile, Instagram, LinkedIn, WhatsApp Business, texto "Sobre" e assinatura de e-mail.
- **robots.txt** é gerado no build a partir de `site.config.mjs` (`src/pages/robots.txt.ts`); não editar à mão.
- **12 artigos** já publicados à mão no lançamento (4 da Rodada 2 + 8 da Rodada 3); os temas correspondentes da `fila.json` estão marcados `publicado` para o robô não repetir. Dois artigos trazem comentário HTML `CONFERIR` (invisível no site) sobre a Resolução CNJ 571/2024 e a LC 840/2011 do DF.

## Comandos locais

```bash
npm install
npm run leis        # baixa os textos legais (ou usa os locais)
npm test            # testa as travas
npm run gerar:dry   # simula a geração sem chave de API
npm run social      # gera carrossel e capa do último artigo
npm run build       # gera o site em dist/
npm run dev         # servidor local
```

## Editar a fila editorial

`conteudo/fila.json`: cada item tem `titulo`, `area` (slug de uma área de `site.config.mjs`), `palavra_chave` e `angulo`. Status `pendente` entra na próxima execução; `publicado` e `rejeitado` são preenchidos pelo robô. Para pausar o robô: Actions → "Gerar artigo (automático)" → "Disable workflow".

## Fase 2 (opcional)

- Publicação automática no Instagram pela API da Meta (exige conta profissional e token).
- Calculadoras (ITCMD-GO/DF, pensão por percentual) como páginas estáticas.
- Vídeo curto por artigo.

## Rodada 4 (10/12/2026): links, stories, kits 10 a 12 e pendências

- **20 artigos** publicados em `src/content/blog/` (8 novos: pensão até quando, execução de alimentos, vocação hereditária, doação e colação, renúncia e cessão de herança, pacto antenupcial, estágio probatório, acumulação de cargos), todos validados e com carrossel em `social/`.
- **`/links`**: página "link da bio" (WhatsApp, áreas, últimos artigos, páginas locais), `noindex`.
- **Stories**: `npm run stories` renderiza `conteudo/stories.json` em `social/stories/` (1080×1920, 2 lâminas + legenda por pergunta). O gerador de lâminas aceita `"formato": "story"`.
- **Config**: `site.config.mjs` ganhou `verificacaoGoogle` (Search Console) e `analytics` (ID GA4). Vazios, nada é renderizado.
- **Kits novos**: `kit/10-contrato-de-honorarios.docx` + `.md` e `kit/03-proposta-honorarios.docx`; `kit/11-google-ads-importar.csv` (Google Ads Editor) + `.md`; `kit/12-plano-90-dias.ics` (Google Agenda) + `.md`.
- **`PENDENCIAS.md`**: lista do que depende de Diego, com caixas de marcação.

## Publicação escalonada (Rodada 5)

Cada artigo tem `pubDate`. O site só exibe (e só gera a página de) artigos cuja data já chegou; os demais ficam no repositório, invisíveis, até o dia marcado. O workflow `deploy.yml` roda todo dia às 7h de Brasília e publica os que venceram. Assim, um estoque de artigos pode sair 1 por dia sem intervenção.

- Ver a agenda: `npm run reagendar -- --listar`
- Redistribuir os ainda não publicados a partir de uma data, a cada N dias: `npm run reagendar -- --inicio 2026-12-16 --intervalo 1` (2 = dia sim, dia não)
- Construir incluindo os agendados, para conferir localmente: `npm run build:tudo`
- O robô (`conteudo.yml`) continua gerando 2 artigos por semana a partir da fila; eles entram com a data do dia.

Base legal local ampliada: `conteudo/leis-locais/` passou a ter também Lei 8.906/1994, Lei 12.318/2010, Lei 6.858/1980, Lei 5.478/1968, Lei 8.429/1992, EC 103/2019, Lei 13.146/2015 e Lei 6.015/1973 (texto do Planalto, baixado em 10/12/2026). Leis estaduais e distritais (Lei 20.756/2020-GO, LC 840/2011-DF, ITCMD-GO, ITCD-DF) e resoluções do CNJ não estão na base: os artigos que as tratam não numeram dispositivos e trazem comentário `<!-- CONFERIR (Diego) -->`.
