/* =========================================================================
   DADOS DA PLATAFORMA
   Estrutura modular: para cadastrar um novo empreendimento, adicione um
   objeto em RE.developments seguindo o mesmo formato do Castanheira 333.
   Todas as informações abaixo foram transcritas do book oficial
   "Castanheira Três Três Três" (Cabral Engenharia & Arquitetura, v07).
   Nada de preço, disponibilidade ou condição comercial foi cadastrado.
   ========================================================================= */
window.RE = {
  version: "0.9-demo",
  broker: {
    name: "Milton Oliveira Júnior",
    first: "Milton",
    title: "Consultoria Imobiliária",
    creci: "CRECI 6627",
    whatsapp: null, // configurável em Área do corretor › Configurações
    tagline: "Seu próximo imóvel começa com a escolha certa.",
    sub: "Uma experiência imobiliária personalizada para ajudar você a visualizar, comparar e escolher seu próximo imóvel.",
    photos: {
      hero: "assets/img/milton/milton-recorte.png",
      editorial: "assets/img/milton/milton-editorial.jpg",
      original: "assets/img/milton/milton-foto-original.jpg"
    },
    // Espaços preparados para os retratos profissionais (ainda não produzidos)
    portraits: [
      { id: "blazer", label: "Blazer azul-marinho · fundo neutro", src: null },
      { id: "arquitetura", label: "Camisa social · ambiente arquitetônico", src: null },
      { id: "editorial", label: "Executivo · iluminação editorial (abertura)", src: null }
    ]
  },

  developments: [
    {
      id: "castanheira-333",
      name: "Castanheira Três Três Três",
      short: "Castanheira 333",
      builder: "Cabral Engenharia & Arquitetura",
      status: "Pré-lançamento",
      city: "Belém · PA",
      address: "Passagem Boa Esperança, Castanheira, Belém",
      headline: "Seu novo endereço fica aqui.",
      summary: "2 quartos, sendo 1 suíte. Apartamentos de 49,41 m² a 52,20 m², com 4 opções de planta e lazer completo no condomínio.",
      theme: { primary: "#6E0D12", deep: "#43070B", light: "#F6F2E9" },
      source: "Book oficial Castanheira Três Três Três · Cabral Engenharia & Arquitetura (v07)",
      cover: "assets/img/castanheira/capa-torres.jpg",
      images: {
        cover: "assets/img/castanheira/capa.jpg",
        towers: "assets/img/castanheira/torres-entardecer.jpg",
        towersVertical: "assets/img/castanheira/torres-vertical.jpg",
        location: "assets/img/castanheira/localizacao.jpg",
        siteplan: "assets/img/castanheira/implantacao.jpg",
        siteTexture: "assets/img/castanheira/implantacao-textura.jpg",
        floorplate: "assets/img/castanheira/pavimento-tipo.jpg",
        living: "assets/img/castanheira/sala-cozinha.jpg",
        living2: "assets/img/castanheira/apto-sala-jantar.jpg",
        model3d: "assets/img/castanheira/maquete-layout-1.jpg"
      },
      video: {
        horizontal: "assets/video/castanheira-333-15s-horizontal.mp4",
        vertical: "assets/video/castanheira-333-15s-vertical.mp4",
        poster: "assets/video/poster-horizontal.jpg", posterV: "assets/video/poster-vertical.jpg"
      },
      nearby: [
        ["Shopping Castanheira", "Líder, Cinema Moviecom, Smart Fit, Unisa"],
        ["BR-316", "indicada no mapa do book"],
        ["Parque do Utinga", "indicado no mapa do book"],
        ["Banco do Brasil", "indicado no mapa do book"]
      ],
      highlights: [
        "2 quartos, sendo 1 suíte",
        "4 opções de planta: 49,41 m² a 52,20 m²",
        "7 apartamentos por pavimento",
        "Pista de corrida de 220 m",
        "Quadra poliesportiva e quadra de beach tennis",
        "Piscina, piscina infantil e churrasqueira",
        "2 salões de festas com cozinha",
        "Edifício garagem com vagas cobertas",
        "Conveniência no condomínio",
        "Perto do Shopping Castanheira"
      ],
      floorplate: {
        perFloor: 7,
        reading: "Como ler o número da unidade: 1502 = 15º pavimento, final 02.",
        note: "Planta ilustrativa. Numeração dos finais e orientação solar sujeitas à validação no quadro oficial de vendas.",
        // posições aproximadas dos finais na imagem do pavimento tipo (%)
        finals: { "05": [25.7, 31.6], "04": [49.4, 33.2], "03": [69.7, 31.2], "06": [11.9, 53.4], "07": [31.2, 61.7], "01": [63.9, 61.7], "02": [86.8, 53.4] }
      },
      plans: [
        { id: "L1", name: "Layout 1", area: 52.20, areaTxt: "52,20 m²", tagline: "Duas sacadas",
          img: "assets/img/castanheira/planta-layout-1.jpg", finals: ["04"],
          bedrooms: 2, suites: 1, baths: 2, balconies: 2, balconyTxt: "Sacada da sala e sacada da suíte",
          sun: "nascente", sunTxt: "Face nascente · sol da manhã (final 04, conforme pavimento tipo do book)",
          extra: [],
          rooms: ["Cozinha / serviço","Estar / jantar","Sacada da sala","Circulação","Quarto","Banheiro","Suíte","Sacada da suíte","Banheiro da suíte"] },
        { id: "L2", name: "Layout 2", area: 50.71, areaTxt: "50,71 m²", tagline: "Mais espaço da sala",
          img: "assets/img/castanheira/planta-layout-2.jpg", finals: ["03","05"],
          bedrooms: 2, suites: 1, baths: 2, balconies: 1, balconyTxt: "Sacada de 2,52 m²",
          sun: "nascente", sunTxt: "Face nascente · sol da manhã (finais 03 e 05, conforme pavimento tipo do book)",
          extra: ["12,84 m² de estar e jantar"], living: 12.84,
          rooms: ["Cozinha","Área de serviço","Estar / jantar","Sacada da sala","Circulação","Quarto","Banheiro","Suíte","Banheiro da suíte"] },
        { id: "L3", name: "Layout 3", area: 49.41, areaTxt: "49,41 m²", tagline: "Suíte com 9,76 m²",
          img: "assets/img/castanheira/planta-layout-3.jpg", finals: ["01","07"],
          bedrooms: 2, suites: 1, baths: 2, balconies: 1, balconyTxt: "Sacada da sala",
          sun: "poente", sunTxt: "Face poente · sol da tarde (finais 01 e 07, conforme pavimento tipo do book)",
          extra: ["Suíte com 9,76 m²"], suiteArea: 9.76,
          rooms: ["Cozinha","Área de serviço","Estar / jantar","Sacada da sala","Circulação","Quarto","Banheiro","Suíte","Banheiro da suíte"] },
        { id: "L4", name: "Layout 4", area: 51.38, areaTxt: "51,38 m²", tagline: "Sem sacada",
          img: "assets/img/castanheira/planta-layout-4.jpg", finals: ["02","06"],
          bedrooms: 2, suites: 1, baths: 2, balconies: 0, balconyTxt: "Sem sacada",
          sun: "lateral", sunTxt: "Laterais do pavimento (finais 02 e 06, conforme pavimento tipo do book)",
          extra: [],
          rooms: ["Estar / jantar","Cozinha / serviço","Circulação","Banheiro","Quarto","Suíte","Banheiro da suíte"] }
      ],
      // Lazer: número = legenda da implantação oficial. pos = posição (%) do marcador na imagem de implantação.
      leisure: [
        { n: "01", name: "Piscina", desc: "Piscina ao ar livre com área rasa e espaço para espreguiçadeiras.", img: "assets/img/castanheira/piscina.jpg", pos: [[34.5, 9.8]], tags: ["familia","lazer"] },
        { n: "02", name: "Piscina infantil", desc: "Indicada na implantação oficial do empreendimento.", img: null, pos: [[38.8, 9.1]], tags: ["familia","criancas"] },
        { n: "03", name: "Churrasqueira", desc: "Espaço coberto com churrasqueira, bancada de apoio e mesas para refeições.", img: "assets/img/castanheira/churrasqueira.jpg", pos: [[43.8, 15.2]], tags: ["social"] },
        { n: "04", name: "Espaços gourmet", desc: "Ambiente com mesa para refeição, estar integrado e bancada de apoio.", img: "assets/img/castanheira/espaco-gourmet.jpg", pos: [[34.5, 59.9],[65.1, 37.6],[82.7, 70.4]], tags: ["social"] },
        { n: "05", name: "Dois salões de festas", desc: "Ambientes com mesas e cozinha de apoio.", img: "assets/img/castanheira/salao-festas.jpg", pos: [[13.3, 14.7],[23, 14.3]], tags: ["social","familia"] },
        { n: "06", name: "Parquinho infantil", desc: "Torre com 2 escorregadores, balanços e gangorras.", img: "assets/img/castanheira/parquinho.jpg", pos: [[28, 62]], tags: ["criancas","familia"] },
        { n: "07", name: "Brinquedoteca", desc: "Ambiente com mesas infantis, livros e brinquedos.", img: "assets/img/castanheira/brinquedoteca.jpg", pos: [[39.4, 59.9]], tags: ["criancas","familia"] },
        { n: "08", name: "Pista de corrida · 220 m", desc: "Pista de corrida de 220 m dentro do condomínio.", img: "assets/img/castanheira/pista-corrida.jpg", pos: [[71, 82.6]], tags: ["esporte"] },
        { n: "09", name: "Quadra poliesportiva", desc: "Quadra poliesportiva para jogar e reunir a turma.", img: "assets/img/castanheira/quadra-poliesportiva.jpg", pos: [[75.5, 44.7]], tags: ["esporte"] },
        { n: "10", name: "Quadra de beach tennis", desc: "Quadra de areia para a prática de beach tennis.", img: "assets/img/castanheira/beach-tennis.jpg", pos: [[86.3, 49.7]], tags: ["esporte"] },
        { n: "11", name: "Conveniência", desc: "Conveniência dentro do condomínio.", img: "assets/img/castanheira/conveniencia.jpg", pos: [[47.9, 58.9]], tags: ["praticidade"] },
        { n: "—", name: "Edifício garagem", desc: "Estrutura exclusiva com vagas cobertas, circulação planejada e acesso organizado para mais praticidade, segurança e conforto no dia a dia.", img: "assets/img/castanheira/edificio-garagem.jpg", pos: [[70, 62]], tags: ["praticidade"] }
      ]
    }
  ],

  // Espaços para futuros cadastros (sem inventar empreendimentos reais)
  slots: [
    { label: "Próximo empreendimento", text: "Espaço reservado para o próximo cadastro do portfólio, de qualquer construtora parceira." },
    { label: "Futuro cadastro", text: "Lançamentos, prontos para morar ou revenda — a estrutura já suporta novos imóveis." }
  ]
};

/* --------- Dados FICTÍCIOS para a demonstração da Área do corretor --------- */
window.RE_DEMO = {
  stages: ["Novo interessado","Primeiro contato","Qualificação","Apresentação do imóvel","Visita","Proposta","Negociação","Venda concluída"],
  contacts: [
    { id: 1, name: "Cliente Exemplo A", phone: "(00) 00000-0001", dev: "castanheira-333", plan: "L1", budget: "A definir", stage: 0, prefs: "Morar · casal · quer duas sacadas", next: "Hoje · enviar apresentação", history: ["Preencheu o assistente de escolha (demonstração)"] },
    { id: 2, name: "Cliente Exemplo B", phone: "(00) 00000-0002", dev: "castanheira-333", plan: "L2", budget: "A definir", stage: 1, prefs: "Família com 1 filho · valoriza sala ampla", next: "Amanhã · ligar", history: ["Primeiro contato por WhatsApp (demonstração)"] },
    { id: 3, name: "Cliente Exemplo C", phone: "(00) 00000-0003", dev: "castanheira-333", plan: "L3", budget: "A definir", stage: 2, prefs: "Investidor · quer suíte maior", next: "Qui · enviar comparativo", history: ["Qualificação concluída (demonstração)"] },
    { id: 4, name: "Cliente Exemplo D", phone: "(00) 00000-0004", dev: "castanheira-333", plan: "L4", budget: "A definir", stage: 3, prefs: "Prefere sem sacada · pratica esportes", next: "Sex · apresentação presencial", history: ["Apresentação agendada (demonstração)"] },
    { id: 5, name: "Cliente Exemplo E", phone: "(00) 00000-0005", dev: "castanheira-333", plan: "L1", budget: "A definir", stage: 4, prefs: "Casal com 2 filhos · lazer é prioridade", next: "Sáb · visita ao decorado/estande", history: ["Visita agendada (demonstração)"] },
    { id: 6, name: "Cliente Exemplo F", phone: "(00) 00000-0006", dev: "castanheira-333", plan: "L2", budget: "A definir", stage: 5, prefs: "Morar sozinho · home office", next: "Seg · retorno da proposta", history: ["Proposta enviada (demonstração)"] },
    { id: 7, name: "Cliente Exemplo G", phone: "(00) 00000-0007", dev: "castanheira-333", plan: "L3", budget: "A definir", stage: 6, prefs: "Investidor · sol da tarde indiferente", next: "Ter · alinhar condições", history: ["Em negociação (demonstração)"] },
    { id: 8, name: "Cliente Exemplo H", phone: "(00) 00000-0008", dev: "castanheira-333", plan: "L1", budget: "A definir", stage: 7, prefs: "Família · duas sacadas", next: "Pós-venda", history: ["Venda concluída (demonstração)"] },
    { id: 9, name: "Cliente Exemplo I", phone: "(00) 00000-0009", dev: "castanheira-333", plan: "L2", budget: "A definir", stage: 0, prefs: "Primeiro imóvel", next: "Hoje · primeiro contato", history: ["Cadastro de demonstração"] },
    { id: 10, name: "Cliente Exemplo J", phone: "(00) 00000-0010", dev: "castanheira-333", plan: "L1", budget: "A definir", stage: 2, prefs: "Casal · sol da manhã", next: "Qua · enviar planta", history: ["Cadastro de demonstração"] }
  ]
};
