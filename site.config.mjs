// ÚNICO arquivo a preencher com os dados do advogado. Tudo o mais lê daqui.
export const site = {
  // URL pública final (GitHub Pages: https://USUARIO.github.io/advogado-site ; domínio próprio: https://www.seudominio.com.br)
  url: 'https://advogadosvev.github.io/advogado-site',   // sem barra final; com domínio próprio: 'https://www.seudominio.adv.br' e base: ''
  base: '/advogado-site',                    // '' quando apontar domínio próprio
  nome: 'Leandro Vilela Marques de Almeida dos Santos',
  oab: 'OAB/DF 53.678',                       // obrigatório em toda peça publicitária (Prov. 205/2021)
  titulo: 'Vilela e Vicentini Advogados | Família, Sucessões e Servidor Público',
  descricao: 'Advocacia em direito de família, inventário e sucessões e direito do servidor público. Atendimento em Goiânia, Brasília e por videoconferência para todo o Brasil.',
  cidade: 'Brasília',
  uf: 'DF',
  atendimento: 'Brasília, Goiânia e online para todo o Brasil, com hora marcada',
  whatsapp: '5561991778940',                  // só dígitos, com DDI 55
  email: 'advogadosvev@gmail.com',
  instagram: 'https://www.instagram.com/vilelaevicentiniadvocacia/',
  linkedin: 'https://linkedin.com/in/SEU_PERFIL',
  escritorio: 'Vilela e Vicentini Advogados', // marca exibida no cabeçalho, títulos e perfis
  idioma: 'pt-BR',
  verificacaoGoogle: '',   // código da tag <meta> do Google Search Console (só o conteúdo de content="..."); vazio = não renderiza
  analytics: '',           // ID do Google Analytics 4 (G-XXXXXXX); vazio = não carrega nada
  // Áreas de atuação: a lista final vem da pesquisa. slug = URL da página.
  areas: [
    { slug: 'direito-de-familia', nome: 'Direito de Família', resumo: 'Divórcio consensual, litigioso e em cartório, guarda, convivência, alimentos, união estável e partilha de bens. Atendimento em Goiânia, Brasília e por videoconferência.',
      faq: [
        { q: 'É possível fazer o divórcio em cartório?', a: 'Sim, quando há consenso e não existem filhos menores ou incapazes, com assistência de advogado (art. 733 do CPC). Com filhos menores, a via é judicial, ainda que consensual.' },
        { q: 'Quanto tempo leva um divórcio consensual?', a: 'Em cartório, poucos dias após a entrega dos documentos. Na via judicial consensual, alguns meses, conforme a comarca.' },
        { q: 'Preciso dividir os bens no divórcio?', a: 'Não necessariamente. A partilha pode ser feita no mesmo ato ou depois, em escritura ou ação própria.' },
      ] },
    { slug: 'inventario-e-sucessoes', nome: 'Inventário e Sucessões', resumo: 'Inventário judicial e extrajudicial, partilha, ITCMD, testamento, alvará judicial e planejamento sucessório em Goiás e no Distrito Federal.',
      faq: [
        { q: 'Inventário em cartório precisa de advogado?', a: 'Sim. A escritura pública de inventário exige a assistência de advogado, que assina o ato com os herdeiros (art. 610, § 2º, do CPC).' },
        { q: 'Qual é o prazo para abrir o inventário?', a: 'Dois meses contados do falecimento (art. 611 do CPC). O atraso pode gerar multa sobre o imposto estadual, conforme a legislação de cada Estado.' },
        { q: 'Herdeiro menor impede o inventário em cartório?', a: 'Em regra o inventário com menor ou incapaz é judicial. A Resolução CNJ 571/2024 passou a admitir a via extrajudicial em hipóteses específicas, mediante autorização judicial. Cada caso deve ser analisado.' },
      ] },
    { slug: 'servidor-publico', nome: 'Servidor Público', resumo: 'Defesa em PAD e sindicância, aposentadoria e revisão de proventos, progressão, incorporação de gratificações, licença-prêmio e concursos públicos. Servidores de Goiás, do Distrito Federal e federais.',
      faq: [
        { q: 'Preciso de advogado no processo administrativo disciplinar?', a: 'A lei não exige, mas a defesa técnica desde a notificação costuma ser decisiva para apontar nulidades, produzir provas e evitar penas desproporcionais.' },
        { q: 'Fui eliminado em concurso. Qual é o prazo para questionar?', a: 'O mandado de segurança deve ser impetrado em até 120 dias do ato (art. 23 da Lei 12.016/2009). Outras ações têm prazos diferentes. Procure orientação logo após a eliminação.' },
        { q: 'Servidor estadual de Goiás e servidor federal seguem as mesmas regras?', a: 'Não. O servidor federal segue a Lei 8.112/1990; o do Estado de Goiás, a Lei estadual 20.756/2020; o do GDF, a Lei Complementar distrital 840/2011. As regras de aposentadoria também diferem.' },
      ] },
  ],
  avisoLegal: 'Conteúdo informativo, elaborado nos termos do Provimento 205/2021 do Conselho Federal da OAB. Não substitui a consulta a um advogado para o caso concreto.',
};
