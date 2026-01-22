export type Item = {
  id: string;
  title: string;
  description?: string;
  image: string;
  href: string;
  badge?: string;
  targetUrl: string;
};

export type Section = {
  id: string;
  title: string;
  icon: "cpu" | "megaphone" | "pen" | "briefcase" | "user" | "book" | "grid";
  items: Item[];
};

export const sections: Section[] = [
  {
    id: "central",
    title: "NÚCLEO CENTRAL",
    icon: "cpu",
    items: [
      { id: "gpt-4", title: "CHATGPT", image: "/assets/bots/central-chatgpt.png", href: "/run/gpt-4", targetUrl: "https://chatgpt.com/" },
      { id: "sora", title: "SORA", image: "/assets/bots/central-sora.png", href: "/run/sora", targetUrl: "https://sora.chatgpt.com/explore" },
      { id: "chatgpt-img", title: "CHATGPT IMÁGENES", image: "/assets/bots/central-chatgpt-img.png", href: "/run/chatgpt-img", targetUrl: "https://chatgpt.com/" },
    ]
  },
  {
    id: "mkt",
    title: "AGENTES MKT",
    icon: "megaphone",
    items: [
      { id: "yt-script", title: "AGENTE DE GUIONES PARA YOUTUBE", image: "/assets/bots/mkt-youtube-script.png", href: "/run/yt-script", targetUrl: "https://chatgpt.com/g/g-684595a3caac8191806db37367fee8e1-agente-de-roteiros-de-video" },
      { id: "reels-title", title: "AGENTE DE TÍTULOS PARA REELS", image: "/assets/bots/mkt-reels-title.png", href: "/run/reels-title", targetUrl: "https://chatgpt.com/g/g-68459a70d520819188ffabbde4b653f6-agente-de-titulos-para-reels" },
      { id: "legends", title: "AGENTE DE LEYENDAS", image: "/assets/bots/mkt-legends.png", href: "/run/legends", targetUrl: "https://chatgpt.com/g/g-68459b4e480c81919d0c8945acf665d2-agente-de-legendas-insta" },
      { id: "pain-points", title: "AGENTE IDENTIFICADOR DE DOLORES", image: "/assets/bots/mkt-pain-points.png", href: "/run/pain-points", targetUrl: "https://chatgpt.com/g/g-68459ae694b48191b7c77ccd687eac02-agente-identificador-de-dores" },
      { id: "yt-titles", title: "AGENTE DE TÍTULOS YOUTUBE", image: "/assets/bots/mkt-youtube-titles.png", href: "/run/yt-titles", targetUrl: "https://chatgpt.com/g/g-684599e7afac81919e9d593c3104a236-agente-de-titulos-para-videos" },
      { id: "email-mkt", title: "AGENTE DE EMAIL MARKETING", image: "/assets/bots/mkt-email.png", href: "/run/email-mkt", targetUrl: "https://chatgpt.com/g/g-684597d33eb88191a58c8e598840b7a5-agente-de-e-mail-marketing" },
      { id: "social", title: "AGENTE DE REDES SOCIALES", image: "/assets/bots/mkt-social.png", href: "/run/social", targetUrl: "https://chatgpt.com/g/g-6844cd68a39c81918525f223bf150b0d-agente-social-media" },
      { id: "carousel", title: "AGENTE CARRUSEL DE INSTAGRAM", image: "/assets/bots/mkt-carousel.png", href: "/run/carousel", targetUrl: "https://chatgpt.com/g/g-68459717be148191b583adda78df2341-agente-carrossel-de-insta" },
      { id: "static", title: "AGENTE DE PUBLICACIONES ESTÁTICAS", image: "/assets/bots/mkt-static.png", href: "/run/static", targetUrl: "https://chatgpt.com/g/g-68459d8a38948191accebff061c668b9-agente-de-posts-estaticos" },
    ]
  },
  {
    id: "redaccion",
    title: "AGENTES DE REDACCIÓN",
    icon: "pen",
    items: [
      { id: "articles", title: "AGENTE DE ARTÍCULOS", image: "/assets/bots/red-articles.png", href: "/run/articles", targetUrl: "https://chatgpt.com/g/g-68459103f06c8191ae6c77d7762d38d6-agente-de-artigos" },
      { id: "thesis", title: "AGENTE DE TESIS", image: "/assets/bots/red-thesis.png", href: "/run/thesis", targetUrl: "https://chatgpt.com/g/g-68459054342c8191ac06f0b267df007b-agente-tcc" },
      { id: "blogs", title: "AGENTE DE BLOGS", image: "/assets/bots/red-blogs.png", href: "/run/blogs", targetUrl: "https://chatgpt.com/g/g-684590b259ec8191a95fafb7a292ccf7-agente-de-blogs" },
      { id: "copy-review", title: "AGENTE REVISOR DE COPY", image: "/assets/bots/red-copy-review.png", href: "/run/copy-review", targetUrl: "https://chatgpt.com/g/g-6845944bf2e48191acc9cd2c6e4bea3f-agente-revisador-de-copy" },
      { id: "writer", title: "AGENTE REDACTOR", image: "/assets/bots/red-writer.png", href: "/run/writer", targetUrl: "https://chatgpt.com/g/g-684594c0943081919d866308bdea69e7-agente-redactor" },
    ]
  },
  {
    id: "negocios",
    title: "AGENTES DE NEGOCIOS",
    icon: "briefcase",
    items: [
      { id: "accountant", title: "AGENTE CONTABLE", image: "/assets/bots/biz-accountant.png", href: "/run/accountant", targetUrl: "https://chatgpt.com/g/g-6844cc8aac888191ac217c088d160d50-agente-contabil" },
      { id: "legal", title: "AGENTE JURÍDICO", image: "/assets/bots/biz-legal.png", href: "/run/legal", targetUrl: "https://chatgpt.com/g/g-68458f60a4148191af5253d7cb54ce30-agente-juridico" },
      { id: "mission", title: "AGENTE DE MISIÓN, VISIÓN Y VALORES", image: "/assets/bots/biz-mission.png", href: "/run/mission", targetUrl: "https://chatgpt.com/g/g-6845984660b48191a781bb0da426c5d5-agente-de-missao-visao-e-valores" },
      { id: "biz-plan", title: "AGENTE DE PLAN DE NEGOCIOS", image: "/assets/bots/biz-plan.png", href: "/run/biz-plan", targetUrl: "https://chatgpt.com/g/g-684593ac18a08191a3977dc3b216cb1b-agente-businessplan" },
      { id: "sales-script", title: "AGENTE DE GUIONES DE VENTA", image: "/assets/bots/biz-sales-script.png", href: "/run/sales-script", targetUrl: "https://chatgpt.com/g/g-68459990b2088191b098ebd25fd61558-agente-script-de-ventas" },
      { id: "finance", title: "AGENTE FINANCIERO", image: "/assets/bots/biz-finance.png", href: "/run/finance", targetUrl: "https://chatgpt.com/g/g-68459170ebb08191b5247153c4a60803-agente-financeiro" },
      { id: "delegate", title: "AGENTE DELEGADOR DE TAREAS", image: "/assets/bots/biz-delegate.png", href: "/run/delegate", targetUrl: "https://chatgpt.com/g/g-684598ee95748191aa1abc5592205bee-agente-delegador-de-tarefas" },
      { id: "lawyer", title: "AGENTE ABOGADO", image: "/assets/bots/biz-lawyer.png", href: "/run/lawyer", targetUrl: "https://chatgpt.com/g/g-68458fd91ce481919382ed160ba2cae6-agente-advogado" },
      { id: "funnel", title: "AGENTE DE EMBUDOS DE PRODUCTO", image: "/assets/bots/biz-funnel.png", href: "/run/funnel", targetUrl: "https://chatgpt.com/g/g-68459c46c768819196708eabdd0270ec-agente-de-funil-de-productos" },
    ]
  },
  {
    id: "profesiones",
    title: "AGENTES DE PROFESIONES",
    icon: "user",
    items: [
      { id: "coach", title: "AGENTE ENTRENADOR PERSONAL", image: "/assets/bots/prof-coach.png", href: "/run/coach", targetUrl: "https://chatgpt.com/g/g-68458ef747208191ad7031f9f8d0d2ce-agente-personal-trainer" },
      { id: "teacher", title: "AGENTE PROFESOR", image: "/assets/bots/prof-teacher.png", href: "/run/teacher", targetUrl: "https://chatgpt.com/g/g-68458e370d3c81918a19dc254f92e514-agente-professor" },
      { id: "nutrition", title: "AGENTE NUTRICIONISTA", image: "/assets/bots/prof-nutrition.png", href: "/run/nutrition", targetUrl: "https://chatgpt.com/g/g-6844cdef2fd08191876f44d99cbcc969-agente-nutricionista" },
      { id: "engineer", title: "AGENTE DE INGENIERÍA", image: "/assets/bots/prof-engineer.png", href: "/run/engineer", targetUrl: "https://chatgpt.com/g/g-68459219b560819188118e3cdca859ba-agente-de-engenharia" },
      { id: "pharma", title: "AGENTE FARMACÉUTICO", image: "/assets/bots/prof-pharma.png", href: "/run/pharma", targetUrl: "https://chatgpt.com/g/g-6845935b489081918c417225ab379994-agente-farmaceutico" },
      { id: "psych", title: "AGENTE PSICÓLOGO", image: "/assets/bots/prof-psych.png", href: "/run/psych", targetUrl: "https://chatgpt.com/g/g-6844cfa425c8819184a6352ea4dab636-agente-psicologo" },
      { id: "therapist", title: "AGENTE TERAPEUTA", image: "/assets/bots/prof-therapist.png", href: "/run/therapist", targetUrl: "https://chatgpt.com/g/g-6844ce7a0c308191bbfc131665894c29-agente-terapeuta" },
    ]
  },
  {
    id: "cursos",
    title: "GPT CURSOS",
    icon: "book",
    items: [
      { id: "course-opt", title: "PROFILE OPTIMIZER PRO", image: "/assets/bots/course-optimizer.png", href: "/run/course-opt", targetUrl: "https://chatgpt.com/g/g-6924bc8e64cc8191bf8c91b5a2900bbf-experto-en-historias" },
      { id: "course-script", title: "BOT DE GUIONES", image: "/assets/bots/course-script.png", href: "/run/course-script", targetUrl: "https://chatgpt.com/g/g-pxcJLRGVT-rex-viral-content-specialist" },
      { id: "course-carousel", title: "BOT DE CARRUSELES", image: "/assets/bots/course-carousel.png", href: "/run/course-carousel", targetUrl: "https://chatgpt.com/g/g-67be86ab786c8191aa0bbcc4ef8f32c5-carruseles-virales-pro" },
      { id: "course-hook", title: "BOT DE GANCHO VISUAL", image: "/assets/bots/course-hook.png", href: "/run/course-hook", targetUrl: "https://chatgpt.com/g/g-6835cfa4e600819191e1dd03ef37bc13-experto-en-gancho-visual" },
      { id: "course-ig", title: "GPT HISTORIAS DE INSTAGRAM", image: "/assets/bots/course-stories-ig.png", href: "/run/course-ig", targetUrl: "https://chatgpt.com/g/g-6924bc8e64cc8191bf8c91b5a2900bbf-experto-en-historias" },
      { id: "course-sell", title: "BOT DE HISTORIAS QUE VENDEN", image: "/assets/bots/course-stories-sell.png", href: "/run/course-sell", targetUrl: "https://chatgpt.com/g/g-67d0ca1a41f08191bd30487146348ddc-stories-strategist" },
      { id: "course-veo3", title: "PROMPTS PARA VEO 3", image: "/assets/bots/course-veo3.png", href: "/run/course-veo3", targetUrl: "https://chatgpt.com/g/g-68c4511db5c4819192bc69f5a18decac-maestro-de-los-prompts-prompts-para-veo3" },
      { id: "course-ads", title: "ANUNCIOS 10X GPT", image: "/assets/bots/course-ads.png", href: "/run/course-ads", targetUrl: "https://chatgpt.com/g/g-67f8ca78882c8191be4a6491033398c0-ads10x-gpt" },
    ]
  },
  {
    id: "generales",
    title: "FUNCIONES GENERALES",
    icon: "grid",
    items: [
      { id: "gen-salary", title: "NEGOCIADOR SALARIAL", image: "/assets/bots/gen-salary.png", href: "/run/gen-salary", targetUrl: "https://chatgpt.com/g/g-6750f060ae18819180433e7b1aa4b998-negociador-salarial" },
      { id: "gen-legend", title: "MENSAJE LEGENDARIO", image: "/assets/bots/gen-legend.png", href: "/run/gen-legend", targetUrl: "https://chatgpt.com/g/g-2mqMPjvcZ-meta-prompt-lendario" },
      { id: "gen-launch", title: "MAESTRO DEL LANZAMIENTO", image: "/assets/bots/gen-launch.png", href: "/run/gen-launch", targetUrl: "https://chatgpt.com/g/g-676761e39bc08191868b0d801dae75e9-pitchmaster" },
      { id: "gen-ab", title: "A/B TESTING AGENT", image: "/assets/bots/gen-ab-test.png", href: "/run/gen-ab", targetUrl: "https://chatgpt.com/g/g-676751799e388191bcdda81e101fe65b-delegador-pro" },
      { id: "gen-vision", title: "TABLERO DE SUEÑOS", image: "/assets/bots/gen-vision-board.png", href: "/run/gen-vision", targetUrl: "https://chatgpt.com/g/g-6845a445a7b48191b679129b7a9772d5-agente-quadro-dos-sonhos" },
      { id: "gen-sell", title: "VENDER MAS PRO", image: "/assets/bots/gen-sell-pro.png", href: "/run/gen-sell", targetUrl: "https://chatgpt.com/g/g-67676238cdc88191a20b8bc0a15240f1-venda-mais-pro" },
      { id: "gen-delegate", title: "DELEGANTE PROFESIONAL", image: "/assets/bots/gen-delegate-pro.png", href: "/run/gen-delegate", targetUrl: "https://chatgpt.com/g/g-67676168ed288191bcdda81e101fe65b-delegador-pro" },
      { id: "gen-content", title: "CREADOR DE CONTENIDO", image: "/assets/bots/gen-content.png", href: "/run/gen-content", targetUrl: "https://chatgpt.com/g/g-67676019bd94819186fa7fd79af3ee98-content-builder" },
      { id: "gen-viral", title: "PUBLICACIONES VIRALES", image: "/assets/bots/gen-viral.png", href: "/run/gen-viral", targetUrl: "https://chatgpt.com/g/g-6750f62020bc819196cc245d88bc2a5c-posts-virais" },
      { id: "gen-upsell", title: "MASTER UPSELL AGENT", image: "/assets/bots/gen-upsell.png", href: "/run/gen-upsell", targetUrl: "https://chatgpt.com/g/g-67673c3b47848191b6bf20bbd19d6781-agente-upsell-master" },
    ]
  },
];
