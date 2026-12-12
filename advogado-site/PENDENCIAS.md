# Pendências de Diego (atualizado em 10/12/2026, Rodada 5)

Tudo o que não depende de você já está no pacote. O que falta, em ordem de prioridade:

## 1. Publicar o site
- [ ] Criar o repositório **público** `gigras/advogado-site` no GitHub (público é exigido pelo GitHub Pages gratuito) e dar acesso ao app Claude em https://github.com/apps/claude/installations/select_target.
- [ ] Me avisar "pronto". Eu faço: `add_repo`, push da `main`, ativação do Pages via `gh api repos/gigras/advogado-site/pages -X POST -f build_type=workflow`, verificação do deploy em `https://gigras.github.io/advogado-site/`.
- [ ] Cadastrar o secret **`ANTHROPIC_API_KEY`** em Settings → Secrets and variables → Actions (eu nunca manuseio a chave). Sem ele, o robô de artigos não roda; o site estático funciona normalmente.

## 2. Canais de contato
- [ ] WhatsApp Business no número (61) 99177-8940 (ou no definitivo): saudação, ausência e respostas rápidas do `kit/02-respostas-rapidas-whatsapp.md` e `kit/09-perfis-e-bios.md`.
- [ ] Google Business Profile como prestador de serviços sem endereço (texto no kit 09). Não usar "Vilela e Vicentini" até a sociedade estar registrada na OAB com esse nome (Prov. 112/2006).
- [ ] Instagram e LinkedIn criados com as bios do kit 09; colar as URLs em `site.config.mjs` (campo `redes`).
- [ ] Confirmar número e e-mail definitivos e atualizar `site.config.mjs` (`whatsapp`, `email`). O e-mail atual fica público no site.

## 3. Medição
- [ ] Google Search Console: verificar a propriedade, enviar `sitemap-index.xml`; copiar o código de verificação para `verificacaoGoogle` em `site.config.mjs`.
- [ ] GA4 (opcional): criar propriedade e colar o ID `G-XXXX` em `analytics` no mesmo arquivo.
- [ ] Google Ads: importar `kit/11-google-ads-importar.csv` no Google Ads Editor (instruções em `kit/11-google-ads-importar.md`); orçamento R$ 5/dia.

## 4. Conferências jurídicas (marcadas [CONFERIR] nos arquivos)
- [ ] **Agenda dos 37 artigos novos**: estão datados 1 por dia de 11/12/2026 a 16/01/2027 e só aparecem no site na data (deploy diário às 7h). Para mudar o ritmo: `npm run reagendar -- --inicio AAAA-MM-DD --intervalo 1` (ou 2). Para ler todos antes: `npm run build:tudo` e abrir `dist/`. Os carrosséis de cada um estão em `social/<data>-<slug>/`.
- [ ] Ler, antes da data, os artigos com comentário `<!-- CONFERIR (Diego) -->` sobre normas estaduais/distritais e do CNJ (Lei 20.756/2020-GO, LC 840/2011-DF, ITCMD-GO/Lei 11.651, ITCD-DF/Lei 3.804, Res. CNJ 571/2024, Res. CNJ 35/2007, Prov. CNJ 100/2020): não foram numerados dispositivos nem alíquotas de propósito. Lista: `grep -l "CONFERIR" src/content/blog/*.md`.
- [ ] Contrato (kit 10): capítulo de honorários do Código de Ética 2015 e art. 8º; arts. 5º § 3º, 7º XIX e 34 VII da Lei 8.906.
- [ ] Artigos com comentário `<!-- CONFERIR (Diego) -->`: LC 840/2011 (DF), Lei 20.756/2020 (GO) e Resolução CNJ 571/2024 (inventário com menor), citados sem número de artigo.
- [ ] Preencher a formação acadêmica do Leandro em `src/pages/sobre.astro` (placeholder).

## 5. Depois de 90 dias
- [ ] Decidir domínio próprio `.adv.br` (Registro.br, ~R$ 40/ano) e apontar para o Pages.
- [ ] Fase 2 opcional: publicação automática no Instagram via API da Meta (exige conta Business e token).

Calendário com os marcos: `kit/12-plano-90-dias.ics`.
