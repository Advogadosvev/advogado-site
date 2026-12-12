# Pendências de Diego: guia passo a passo (11/12/2026)

Tudo o que não depende de você já está no pacote. Abaixo, em ordem de execução, o que só você pode fazer, com os passos de cada item. Os caminhos de menu de GitHub, Google e Meta mudam de vez em quando; se um botão não estiver onde o texto diz, procure pelo nome indicado. Arquivos citados estão na pasta `advogado-site/` do zip.

## 0. Antes de começar (5 min)
- Descompactar `advogado-site.zip` numa pasta do computador. Tudo que o guia cita está dentro de `advogado-site/`.
- Ter em mãos: login do GitHub (conta `Advogadosvev`, criada em 12/12/2026 com `advogadosvev@gmail.com`), celular com o chip (61) 99177-8940, conta Google que será a do Leandro (ou criar uma nova, ex. `leandrovilela.adv@gmail.com`), dados do Leandro (nome completo, OAB/DF 53.678, formação).

## 1. Publicar o site (GitHub + Pages) — 15 min, depende só de Diego
> Situação em 12/12/2026: o login na conta `gigras` travou na verificação de aparelho; foi criada a conta GitHub `Advogadosvev`, e o site passa a `https://advogadosvev.github.io/advogado-site/`. A recuperação do e-mail da conta `gigras` segue pendente, por causa dos outros projetos que estão nela.
- [ ] Entrar em github.com logado como `Advogadosvev` → botão "+" → "New repository". Nome exato `advogado-site`; visibilidade **Public** (o Pages gratuito exige público); não marcar README nem .gitignore (repositório vazio). Criar.
- [ ] Dar acesso ao app Claude: github.com/settings/installations → "Claude" → Configure → em "Repository access" marcar "Only select repositories" e incluir `advogado-site` → Save. (Se o app não aparecer, instalar em github.com/apps/claude.)
- [ ] Voltar aqui e escrever "pronto". Eu faço: anexar o repositório, enviar os commits da `main`, ligar o Pages em modo workflow e conferir o deploy. Resultado esperado: `https://advogadosvev.github.io/advogado-site/` no ar em até 5 min.
- [ ] Alternativa sem mim: na pasta `advogado-site` rodar `git remote add origin https://github.com/Advogadosvev/advogado-site.git && git push -u origin main`; depois em Settings → Pages → Source escolher "GitHub Actions". O workflow `Publicar site` roda sozinho.
- [ ] Conferir: abrir a URL, clicar em 2 artigos, abrir `/links/` e `/blog/`.

## 2. Chave da API (robô de artigos e revisor) — 10 min
- [ ] console.anthropic.com → criar conta ou entrar → Billing: cadastrar cartão e colocar limite mensal (sugestão R$ 100 / US$ 20) → API Keys → Create Key → copiar (só aparece uma vez).
- [ ] No repositório: Settings → Secrets and variables → Actions → New repository secret → Name `ANTHROPIC_API_KEY`, Value = a chave → Add. Nunca colar a chave em arquivo do repositório nem em conversa.
- [ ] Teste: Actions → workflow "Gerar artigo" → Run workflow. Em ~3 min deve aparecer um commit novo e, no deploy do dia seguinte às 7h, o artigo. Se falhar, a aba Actions mostra o erro e uma issue é aberta.
- [ ] Opcional, se quiser aprovar antes de publicar: Settings → Secrets and variables → Actions → aba Variables → New variable `REVISAO_MANUAL` = `true` (o robô passa a abrir pull request em vez de publicar).

## 3. WhatsApp Business — 20 min
- [ ] Instalar "WhatsApp Business" (app verde com "B") no celular do número (61) 99177-8940. Se o número já estiver no WhatsApp comum, o app oferece migrar; aceitar.
- [ ] Perfil comercial: nome "Vilela e Vicentini Advogados", categoria "Advogado", descrição e horário copiados de `kit/09-perfis-e-bios.md` seção 4, e-mail e site `https://advogadosvev.github.io/advogado-site/`.
- [ ] Ferramentas comerciais → Mensagem de saudação e Mensagem de ausência: textos da seção 4 do kit 09.
- [ ] Respostas rápidas: criar uma por bloco de `kit/02-respostas-rapidas.md` (atalho sugerido entre parênteses em cada bloco).
- [ ] Etiquetas: criar "Novo contato", "Triagem feita", "Proposta enviada", "Cliente", "Perdido" (mesmas colunas da planilha `kit/07-crm-planilha.xlsx`).
- [ ] Testar o link `https://wa.me/5561991778940` a partir de outro celular: deve abrir a conversa com a saudação.

## 4. Google Business Profile — 20 min (+ dias para verificação)
- [ ] business.google.com com a conta Google do Leandro → "Adicionar empresa".
- [x] Perfil criado em 12/12/2026 com o nome "Vilela e Vicentini Advogados" (conta `advogadosvev@gmail.com`). Conferir: categoria "Advogado", sem local físico, área de atendimento Brasília-DF e Goiânia-GO.
- [ ] Telefone (61) 99177-8940, site `https://advogadosvev.github.io/advogado-site/`, descrição de 750 caracteres da seção 1 do kit 09 (sem "especialista").
- [ ] Verificação: o Google pede vídeo, telefone ou carta; seguir o que oferecer. Sem endereço físico, a verificação pode demorar dias.
- [ ] Depois de verificado: adicionar 3 fotos (foto do Leandro, logotipo simples, imagem de capa de `public/capas/`), horário de atendimento e as perguntas e respostas da seção 1 do kit 09. Ativar mensagens.
- [ ] Pedir as primeiras avaliações pelo texto de `kit/05-pedido-de-avaliacao.md` (só a pessoas realmente atendidas).

## 5. Instagram e LinkedIn — 30 min
- [ ] Instagram: a conta `@vilelaevicentiniadvocacia` já existe. Falta: trocar o nome de exibição (hoje "Digras") para "Vilela e Vicentini Advogados"; mudar para conta profissional (Configurações → Tipo de conta → Profissional → Empresa, categoria Advogado); foto; bio da seção 2 do kit 09; link da bio com o endereço do site terminado em `/links/`.
- [ ] Publicar os 9 posts de `social/lancamento/` (1 a cada 2 dias) com a `legenda.txt` de cada pasta; depois, 1 carrossel por semana de `social/<data>-<slug>/` no dia da data (os artigos aparecem no site nesse dia).
- [ ] Stories: `social/stories/` traz 10 pares pergunta/resposta para a caixinha de perguntas; usar no fluxo terça/quarta do calendário (kit 12).
- [ ] LinkedIn: perfil do Leandro com título e resumo da seção 3 do kit 09; 1 artigo de servidor por semana, publicado como post com link.
- [ ] Colar as URLs finais em `site.config.mjs` (campos `instagram` e `linkedin`, linhas 15 e 16), salvar, `git commit -am "redes" && git push`. O deploy roda sozinho.

## 6. Número e e-mail definitivos — decisão de Diego
- [x] E-mail: conta Google `advogadosvev@gmail.com` criada em 12/12/2026 e já gravada no campo `email` do `site.config.mjs`.
- [ ] Número: opções no fim de `kit/08-google-ads-e-caixinhas-instagram.md` (eSIM pré-pago ou número virtual, preços [CONFERIR]). Ao definir, trocar `whatsapp` em `site.config.mjs` (só dígitos com 55) e refazer o item 3.

## 7. Google Search Console e GA4 — 15 min
- [ ] search.google.com/search-console → Adicionar propriedade → tipo "Prefixo do URL" → `https://advogadosvev.github.io/advogado-site/` → método "Tag HTML" → copiar só o conteúdo de `content="..."`.
- [ ] Colar em `site.config.mjs` campo `verificacaoGoogle`, commit, push, esperar o deploy (~3 min), voltar ao Search Console e clicar "Verificar".
- [ ] Sitemaps → enviar `sitemap-index.xml`. Em alguns dias, "Páginas" mostra o que foi indexado.
- [ ] GA4 (opcional): analytics.google.com → criar propriedade → fluxo de dados Web → copiar o ID `G-...` → colar em `analytics` no `site.config.mjs`, commit, push.

## 8. Google Ads — 20 min, só depois do item 1 e com cartão
- [ ] ads.google.com → criar conta no modo especialista (pular a campanha guiada) → Faturamento com cartão e, em Configurações da conta, um limite de gasto mensal (R$ 150).
- [ ] Baixar o Google Ads Editor (gratuito) → adicionar a conta → Conta → Importar → "Do arquivo" → `kit/11-google-ads-importar.csv` → conferir mapeamento das colunas → Concluir → Postar.
- [ ] Na interface web: campanha "Conteúdo informativo…" → Configurações: só Rede de Pesquisa (desmarcar parceiros e display), locais Brasília e Goiânia (raio 40 km), idioma português, orçamento R$ 5/dia, lances "Maximizar cliques" com CPC máximo R$ 3. Ativar.
- [ ] Instruções completas em `kit/11-google-ads-importar.md`. Rever em 2 semanas: cortar grupos sem contato.

## 9. Conferências jurídicas antes das datas de publicação
- [ ] Lista dos artigos com ressalva: na pasta do site, `grep -l "CONFERIR" src/content/blog/*.md` (ou procurar "CONFERIR" nos .md com o editor). Cada comentário no fim do arquivo diz o que conferir (normas estaduais/CNJ não numeradas; nada de alíquota).
- [ ] Ler cada artigo até a sua data (`AGENDA-ARTIGOS.txt`). Para corrigir: editar o .md, rodar `node scripts/validar-artigo.mjs src/content/blog/<slug>.md`, commit, push.
- [ ] Para adiar um artigo específico: mudar a linha `pubDate:` para uma data futura. Para redistribuir todos: `npm run reagendar -- --inicio 2026-12-20 --intervalo 2`.
- [ ] Contrato (kit 10): conferir o capítulo de honorários do Código de Ética 2015 e os arts. 5º § 3º, 7º XIX e 34 VII da Lei 8.906 antes do primeiro uso; remover as "Notas para o escritório" ao enviar.

## 10. Página "Sobre"
- [ ] Abrir `src/pages/sobre.astro`, linha 10: substituir o texto entre colchetes pela formação do Leandro (graduação, ano, cursos). Commit e push.
- Nome público definido por Diego em 12/12/2026: "Vilela e Vicentini Advogados". A ressalva do Prov. 112/2006 (uso de nome de sociedade depende do registro na OAB) foi informada e o risco foi aceito por ele.

## 11. Rotina (a partir do lançamento)
- [ ] Importar `kit/12-plano-90-dias.ics` no Google Agenda (Configurações → Importar e exportar). Se o lançamento não for 15/12, arrastar os eventos ou pedir para eu regenerar.
- [ ] Segunda: ler a issue "Resumo semanal" no GitHub (quando o robô estiver ativo) e atualizar a planilha CRM. Quarta: postar o carrossel do dia. Sexta: pedir avaliações e enviar 2 mensagens da rede de indicação (kit 04).

## 12. Depois de 90 dias
- Domínio `.adv.br` no Registro.br (~R$ 40/ano) apontando para o Pages; trocar `url` e `base` em `site.config.mjs` e `astro.config.mjs`. Avaliar publicação automática no Instagram (API da Meta, exige conta Business).
