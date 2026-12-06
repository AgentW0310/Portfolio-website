import React, { useEffect, useRef, useState } from 'react'
import ProjectImage from './ProjectImage'
import LineWaves from './LineWaves'
import ScrollReveal from './ScrollReveal'
import useNativeCarousel from './useNativeCarousel'
import { afterGameplay } from './afterGameplay'
import { buildExtraLocales, detectInitialLanguage, languageOptions, localeUi } from './locales'

const projectMedia = {
  forbidden: [
    ...['01.png','02.png','03.png','04.png','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg']
      .map((file) => `/assets/projects/forbidden-fruit/gallery/${file}`),
  ],
  lost: [
    ...['01.jpeg', '02.jpeg', '04.jpeg', '08.jpeg', '03.jpeg', '05.jpeg', '06.jpeg', '07.jpeg',
      '09.jpeg', '10.jpeg', '11.jpeg', '12.jpeg', '13.jpeg', '14.jpeg',
      '15.jpg', '16.jpg', '17.jpg', '18.jpg']
      .map((file) => `/assets/projects/am-i-lost/gallery/${file}`),
    '/assets/projects/am-i-lost/runway-01.JPG',
    '/assets/projects/am-i-lost/runway-02.JPG',
  ],
  dante: [
    ...['01.jpeg', '02.jpeg', '03.jpeg', '04.jpeg', '05.jpeg', '06.jpeg', '07.jpeg', '08.jpeg',
      '12.jpeg', '09.jpg', '10.jpg', '11.jpg', '13.jpg', '14.jpg', '15.jpeg']
      .map((file) => `/assets/projects/dantes-game/gallery/${file}`),
  ],
  peeping: [
    '/assets/projects/peeping/gallery/01.jpeg',
    '/assets/projects/peeping/gallery/02.jpeg',
    ...Array.from({ length: 5 }, (_, index) => `/assets/projects/peeping/gallery/${String(index + 3).padStart(2, '0')}.jpg`),
  ],
}

const commercialMedia = {
  dunhuang: Array.from({ length: 6 }, (_, index) => `/assets/commercial/dunhuang/${index + 1}.JPG`),
  cap: ['cover.png', 'front.png', 'right.png', 'detail.png'].map((file) => `/assets/commercial/cap/${file}`),
  ring: ['01.png', '02.png'].map((file) => `/assets/commercial/star-ring/${file}`),
  cat: ['/assets/commercial/black-cat/cover.jpg'],
  hunger: [
    '/assets/commercial/of-hunger-gray/EN3_c73a1336-fbdd-4dde-a571-0451af475a90.webp',
    '/assets/commercial/of-hunger-gray/EN_2d3d56fa-4721-4116-8fa1-5c0ca3db35af.webp',
    '/assets/commercial/of-hunger-gray/EN2_8c853915-379b-46c2-b93a-8193cc2fdad2.webp',
    '/assets/commercial/of-hunger-gray/1_9ef7b55f-0a47-4795-bc80-ae950f171969.webp',
    '/assets/commercial/of-hunger-gray/2_12fab2c0-af22-43a0-85d8-eb4ee206f534.webp',
    '/assets/commercial/of-hunger-tiger/EN3_ec15a601-0e78-4c60-a474-c34266d45a97.webp',
    '/assets/commercial/of-hunger-tiger/EN_ebd0a7cc-0ca0-4432-9e7f-eb078b041599.webp',
    '/assets/commercial/of-hunger-tiger/EN2_dbdc14c6-9eda-47d0-80c7-35f4b3576bd1.webp',
    '/assets/commercial/of-hunger-tiger/1_40b6c954-93a8-4d65-8d64-369af3866852.webp',
    '/assets/commercial/of-hunger-tiger/2_112cc149-11d9-49d4-8de5-8f9ec07f7aeb.webp',
  ],
}

const commercialShowcaseCovers = {
  dunhuang: '/assets/commercial/dunhuang/1.JPG',
  cap: '/assets/commercial/cap/front.png',
  ring: '/assets/commercial/star-ring/01.png',
  cat: '/assets/commercial/black-cat/cover.jpg',
  hunger: '/assets/commercial/of-hunger-gray/EN_2d3d56fa-4721-4116-8fa1-5c0ca3db35af.webp',
}

function galleryLayout(projectId, index) {
  const layouts = {
    'forbidden-fruit': ['wide', 'wide', 'wide', 'wide', 'wide', 'portrait', 'wide', 'wide', 'wide'],
    flow: ['wide', 'wide', 'wide', 'wide', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'wide', 'wide', 'wide', 'wide', 'portrait', 'portrait'],
    'dantes-game': ['cinema', 'cinema', 'cinema', 'cinema', 'cinema', 'cinema', 'cinema', 'cinema', 'wide', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait', 'portrait'],
    peeping: ['portrait', 'wide', 'wide', 'wide', 'wide', 'wide', 'wide'],
  }
  return layouts[projectId]?.[index] || 'wide'
}

const copy = {
  en: {
    nav: ['Home', 'Selected Work', 'Commercial Works', 'About'],
    contact: 'Contact',
    eyebrow: 'Jewelry · Fashion Artefacts · Contemporary Art',
    heroTitle: ['OBJECTS', 'BECOME', 'IDENTITY'],
    heroSub: 'Zhuangwei Liu creates wearable objects that examine desire, identity and the social systems surrounding the body.',
    swipe: 'Swipe to explore',
    aboutLabel: '01 — Profile',
    aboutTitle: 'Between the intimacy of jewelry and the scale of performance.',
    aboutBody:
      'I make jewelry, accessories and objects, but I usually begin with something less visible: a restrained emotion, a social distance, or a question that stays longer than expected. Making gives these quiet observations a body. It allows me to hold them at a distance, examine them, and return them to the world in another form.',
    aboutSecond:
      'I grew up and studied design in China, then continued my practice in London. I am drawn to work that does not explain itself too quickly—objects that remain precise yet slightly unresolved, intimate yet conscious of the systems around them. Between independent practice and commercial development, I look for a balance between sensitivity, structure and the reality of production.',
    based: 'London · Available for design, art and commercial collaborations',
    experience: 'Selected experience',
    autobiographyTitle: 'Building a Self Through Contradictions',
    autobiography: [
      'I have never considered myself a designer in the conventional sense. Design is one of the ways through which I understand the world, but it is not my only language. My curiosity regularly crosses the borders of my profession and enters fields that may initially appear unrelated: music, languages, manga, physical training, nutrition, and the quiet observation of people and social behaviour. They do not form a neat or linear path, yet together they shape how I perceive, learn and create.',
      'I have never received formal training in music theory, but through repeated listening I can deconstruct the melody, rhythm, instrumentation and arrangement of a pop song, then reconstruct it with a high degree of fidelity. To me, this is more than an auditory skill. It is an instinct for tracing structure—recognising order within complex information and rebuilding it piece by piece. The same instinct appears in my design practice: I tend to notice relationships that are difficult to articulate, then search for the materials, forms and visual language through which they might become tangible.',
      'My relationship with languages developed through a similarly unconventional process. Without systematic courses, I learned largely through music, moving images and sustained attention to context. Over time, I became able to understand most everyday Cantonese content and to communicate at a basic level in Japanese. What interests me is not vocabulary alone, but the emotional rhythm and mode of thought carried by a language. Entering another language feels like temporarily borrowing another sense.',
      'I also work as a manga artist. Manga has taught me to think about the relationship between image, time and narrative: how an action is divided, how an emotion can remain inside a silent panel, and how an absent moment may be completed by the viewer. My study of physical training and nutrition allows me to understand the body at another scale—as a living system that tires, adapts, resists and rebuilds itself. This understanding shapes how I approach jewelry and wearable objects: not as decoration placed upon a body, but as forms that negotiate weight, movement, touch and psychological boundaries.',
      'There are obvious contrasts between these identities, but I have never felt the need to compress them into a perfectly coherent label. I understand myself instead as someone who continuously learns, disassembles and reconstructs. A wide range of interests can mean taking the longer route, but it also prevents me from being confined by the habits of a single discipline. I move between sensitivity and structure, imagination and production, private experience and public context.',
      'My life has not followed an orderly or predictable route. I have lived through circumstances that, given a choice, most people might not willingly choose. I do not want suffering to explain me, nor do I wish to turn it into a narrative for display. Those experiences belong to me, but they do not define me. I am grateful instead for the sensitivity, resilience and judgement they left behind. They taught me to continue working inside uncertainty, to construct my own order when no ready-made answer exists, and to remain curious enough to keep learning and creating.',
      'What distinguishes my practice is not simply the number of apparently unrelated things I can do. It is my belief that connections exist between different forms of knowledge before they become visible. My work takes shape within those connections: between sound and form, language and identity, body and object, and private experience and the wider realities that surround it.',
    ],
    exp: [
      ['BeJustHuG / BJHG', 'Product & Accessory Designer', '2025 — 2026'],
      ['Independent Practice', 'Designer & Artist', '2024 — Present'],
      ['UAL — London College of Fashion', 'MA Fashion Artefact', '2022 — 2026'],
      ['Beijing Institute of Fashion Technology', 'BA Product Design — Jewelry', '2017 — 2021'],
    ],
    projectsLabel: '02 — Selected work',
    projectsTitle: 'Objects that test the borders between the body and society.',
    view: 'View case',
    projectIntro: 'Four selected projects from the supplied portfolio. Research has been distilled into a concise premise; the visual focus remains on the resolved work and final photography.',
    projects: [
      {
        id: 'forbidden-fruit',
        no: '01',
        title: 'Forbidden Fruit',
        subtitle: 'Desire Beneath Prohibition',
        type: 'Wearable Object · Jewelry',
        year: '2021',
        cover: '/assets/projects/forbidden-fruit/cover.png',
        indexCover: '/assets/projects/forbidden-fruit/gallery/02.png',
        statement:
          'Forbidden Fruit examines the tension created when systems of protection become systems of prohibition. Taking the apple as a symbol of knowledge, temptation and transgression, the project turns curiosity into a polished object that can be approached, handled and worn.',
        details: [
          'The project began with the absence of a cultural-content rating system in China. Films, games and other cultural products containing adult elements may face a one-size-fits-all response: they are not approved for import, or may be blocked altogether, rather than being made available to different audiences through classification. This led me to consider how protection can become prohibition—and how prohibition can make the unseen more magnetic. I became interested in the psychological state of moving repeatedly toward something one has been told not to touch.',
          'The apple connects knowledge, temptation, corruption and sin. Through collage, painting and physical experiments—including the suspended tension between balloons and sharp points—I translated that contradiction into jewelry. Smooth surfaces invite contact while compressed structures hold the body at the threshold between attraction and restraint.',
        ],
        focus: 'Prohibition · Curiosity · Tension',
        media: projectMedia.forbidden,
      },
      {
        id: 'flow',
        no: '02',
        title: 'Flow',
        subtitle: 'Bodies in Constant Transit',
        type: 'Jewelry Collection · Body Objects',
        year: '2020',
        cover: '/assets/projects/am-i-lost/cover.jpeg',
        statement:
          'Flow responds to the continuous movement of people during China’s Spring Festival travel rush. Migration maps are read alongside the body’s vascular system, translating routes, circulation and pressure into jewelry that spreads across the neck, chest, arms and hands.',
        details: [
          'The Spring Festival travel rush is not only a seasonal spectacle; it reflects the long-term distance between where people live, work and belong. Urban–rural development has made repeated migration historically inevitable, leaving millions of people moving between two or more places along routes that seem to have no final end.',
          'Migration data from Beijing and Shenzhen forms central, radial networks that resemble a heart pumping blood through the body. I compared these maps with vessels in the heart, lungs, shoulders, arms, wrists and fingers, then developed an organic vocabulary of branching and circulation. Each wearer becomes both an individual body and one moving cell within a larger social system.',
        ],
        focus: 'Migration · Circulation · Body',
        media: projectMedia.lost,
      },
      {
        id: 'dantes-game',
        no: '03',
        title: 'Dante’s Game',
        subtitle: 'Who Defines the Perfect Body?',
        type: 'Participatory Performance · Wearable System',
        year: '2021',
        cover: '/assets/projects/dantes-game/face.jpeg',
        statement:
          'Dante’s Game questions who authors the standards by which bodies are judged. Participants altered images according to their own ideals; these interventions became lightweight wearable forms and the rules of a live chasing game about comparison, control and bodily exchange.',
        details: [
          'A questionnaire explored dissatisfaction with facial features and body shape, the influence of other people’s evaluations, and whether beauty is a personal judgement or an inherited social rule. Rather than treating the answers as statistics alone, I built an imagined world governed by Dante—a rule-maker who turns aesthetic judgement into a playable system.',
          'Four participants edited photographs of my face and body according to their own standards. I extracted the altered forms, rebuilt them as lightweight resin objects for the head, shoulders, waist, hips and feet, and returned them to the participants through a four-stage game. Scoring, body exchange and a live chasing round expose how quickly preference becomes hierarchy, discipline and control.',
        ],
        videoId: 'lQP3Si30ioM',
        focus: 'Beauty Standards · Participation · Performance',
        media: projectMedia.dante,
      },
      {
        id: 'peeping',
        no: '04',
        title: 'Peeping',
        subtitle: 'The Distance Between Looking and Being Seen',
        type: 'Interactive Wearable · Kinetic Object',
        year: '2021',
        cover: '/assets/projects/peeping/cover.jpg',
        statement:
          'Peeping reflects on privacy and the desire to look into other people’s lives in the age of mass data. A proximity sensor activates a servo-driven folded structure, turning the act of approaching into an uneasy exchange between observer, object and observed body.',
        details: [
          'The project begins with the urge to enter another person’s inner world—and the way that urge can become a desire for control. In an environment shaped by mass data, privacy is increasingly accessible and compromise becomes ordinary. Peeping turns this invisible condition into a physical encounter.',
          'A distance sensor reads the approach of another body. The signal activates a servo, which pulls fishing line through a folded paper structure and causes the wearable form to open, contract and react. The observer’s movement therefore becomes part of the work: looking is no longer passive, and proximity produces a visible response from the body being watched.',
        ],
        focus: 'Privacy · Surveillance · Interaction',
        media: projectMedia.peeping,
      },
    ],
    archiveLabel: 'Selected objects & recognition',
    archiveTitle: 'Further work',
    archive: [
      ['Jump & Dance', 'Olympic creative object', 'Runner-up — 2020 Tokyo Olympics Chinese Zodiac Creative Exhibition', '/assets/projects/other/jump-and-dance.png'],
      ['The Lipsticks', 'Product concept', 'A modular cosmetic object developed through industrial design language', '/assets/projects/other/lipsticks.jpg'],
      ['Silver Bullet', 'Product concept', 'A cosmetic object balancing mechanical precision and ritual', '/assets/projects/other/silver-bullet.jpg'],
    ],
    commercialLabel: '03 — Commercial work',
    commercialTitle: ['FORM,', 'BORN OF', 'INTENT'],
    displayName: 'ZHUANGWEI LIU',
    commercialIntro: 'Selected commissioned and brand-led work across accessories, jewelry, gifting and wearable technology.',
    commercial: {
      dunhuang: {
        title: 'BJHG × Dunhuang Museum',
        subtitle: 'Rituals Reimagined',
        year: '2025',
        type: 'New Year Gift Set · Product & Visual Development',
        body: 'A festive gift set that brings Dunhuang’s visual memory into a contemporary game ritual. The project moves from graphic language and object development to packaging, sampling and the final photographic world.',
      },
      cap: {
        title: 'Wear for Fun',
        subtitle: 'An Attitude in Motion',
        year: '2025',
        type: 'Accessory Design · Product Development',
        body: 'A structured trucker cap developed through proportion, embroidery placement, washed colour and production detailing.',
      },
      ring: {
        title: 'BJ Star Ring',
        subtitle: 'A Symbol in Orbit',
        year: '2025',
        type: 'Jewelry Design · 3D Development',
        body: 'A sculptural ring built around a compressed star form, balancing fluid surfaces with a compact graphic silhouette.',
      },
      cat: {
        title: 'Black Cat Earrings',
        subtitle: 'A Character in Motion',
        year: '2025',
        type: 'Jewelry Design · Product Development',
        body: 'A playful two-part earring that turns the black cat into a precise, wearable character with movement and contrast.',
      },
      hunger: {
        title: 'Of Hunger AI Earphones',
        subtitle: 'Stone, Sound and Body',
        year: '2024',
        type: 'Supply-chain Coordination · Form Refinement · Production Development',
        body: 'For the Grey Zircon and Tiger’s Eye editions, my role centred on translating an existing design direction into a more resolved product—coordinating suppliers, refining form and fit, and supporting the path from sample to production.',
      },
    },
    practiceLabel: '03 — Practice',
    practiceTitle: 'A hybrid practice, grounded in making.',
    strengths: [
      ['01', 'Concept & Research', 'Turning cultural observation and social questions into focused, original design propositions.'],
      ['02', 'Material & Making', 'Metal craft, stone setting, model making and mixed-material testing with attention to tactility and finish.'],
      ['03', '3D Development', 'Rhino, Shapr3D and KeyShot—from sketch and prototype to resolved form and production communication.'],
      ['04', 'Visual Narrative', 'Building a coherent world around an object through styling, photography, performance and spatial display.'],
    ],
    endSmall: 'For commissions, collaborations and opportunities',
    endTitle: ['LET’S CREATE', 'A NEW', 'LANGUAGE.'],
    email: 'lzw0310lk@gmail.com',
    instagram: 'cheungway_lau',
    copyright: '© 2026 ZHUANGWEI LIU. ALL RIGHTS RESERVED.',
  },
  zh: {
    nav: ["首页", "精选作品", "商业项目", "关于我"],
    contact: "联系我",
    eyebrow: '珠宝 · 时尚物件 · 当代艺术',
    heroTitle: ['物件', '成为', '身份'],
    heroSub: '刘庄威以可穿戴物件为媒介，探触欲望、身份与身体周围悄然运作的社会秩序。',
    swipe: '左右滑动浏览',
    aboutLabel: '01 — 个人简介',
    aboutTitle: "从贴近身体的珠宝，到面向观众的表演",
    aboutBody: "我做珠宝、配饰，也做可以拿在手里或戴在身上的物件。创作常常不是从一个形状开始，而是从某种说不出口的情绪、人与人之间的距离，或一个一直没想通的问题开始。做成实物之后，我就能把它放在面前，重新观察。",
    aboutSecond: "我在中国学习设计，后来到伦敦继续创作。我喜欢形态清晰、却不把意思说尽的作品。它们可以贴近身体，也可以追问身体之外的规则。在独立创作和产品开发之间，我一直在想，怎样让感受、结构和实际生产彼此支持。",
    based: "现居伦敦 · 欢迎设计、艺术与品牌合作",
    experience: "主要经历",
    autobiographyTitle: "在不同兴趣之间，找到自己的方法",
    autobiography: [
      "我不太把自己看成传统意义上的设计师。设计是我认识世界的一种方式，音乐、语言、漫画和训练也是。它们看似不相干，却都影响我观察和制作的方式。",
      "我没有系统学过乐理，但会反复听一首歌，把旋律、节奏、音色和编曲拆开，再试着复原。在设计里我也会这样做：先找出各部分之间的关系，再决定用什么材料、形态和表达方式。",
      "我学语言也主要靠听歌、看片和留意真实对话。现在我大致能听懂日常粤语，也能用日语简单交流。除了词义，我更在意一句话的节奏，以及同一件事在不同语言里会怎么说。",
      "画漫画时，我要决定一个动作分成几格，在哪里停顿，又把哪些瞬间留给读者补上。训练和饮食则让我看到身体如何疲劳、恢复和适应。这些经验让我把珠宝和配饰看成与身体一起活动的东西，而不只是表面的装饰。",
      "这些兴趣有时让我绕远路，也让我不必只从一个专业的角度看问题。我喜欢在直觉与结构、想象与生产、个人经验与公共议题之间来回切换。",
      "有些经历改变了我，但我不想用它们解释自己，也不觉得必须把它们讲出来。它们留下的敏感、韧性和判断力，让我在没有现成答案的时候仍愿意动手试。",
      "听过的声音、学过的语言、身体的感受，都可能在同一件作品里相遇。这些看似无关的经验怎样发生联系，是我一直想弄明白的事。",
    ],
    exp: [
      ['BeJustHuG / BJHG', '产品与配饰设计师', '2025 — 2026'],
      ['独立实践', '设计师 / 艺术家', '2024 — 至今'],
      ['伦敦艺术大学——伦敦时装学院', 'MA Fashion Artefact / 时尚手工艺品', '2022 — 2026'],
      ['北京服装学院', '产品设计（珠宝）本科', '2017 — 2021'],
    ],
    projectsLabel: "02 / 精选作品",
    projectsTitle: "身体与社会之间的物件",
    view: "查看作品",
    projectIntro: '以下四个项目来自本次提供的完整作品集。网站将调研压缩为清晰的创作命题，把视觉重心留给最终作品与成品摄影。',
    projects: [
      {
        id: 'forbidden-fruit',
        no: '01',
        title: 'Forbidden Fruit',
        subtitle: "越是禁止，越想靠近",
        type: "可佩戴物件 · 珠宝",
        year: '2021',
        cover: '/assets/projects/forbidden-fruit/cover.png',
        statement: "当保护变成禁令，人会不会更想靠近被禁止的东西？我用一颗可以触碰和佩戴的苹果，把好奇和迟疑放到同一个动作里。",
        details: [
          "这个项目从我对文化内容分级的疑问开始。面对含有成人元素的电影和游戏，如果没有按年龄区分，而是直接限制引进或访问，原本出于保护的措施也可能让人对看不见的内容更好奇。",
          "苹果让我想到知识、诱惑和越界。我先做了拼贴和绘画，再观察气球与尖锐物逐渐靠近时的张力。最后，珠宝的光滑表面让人想伸手，受挤压的结构又让人下意识停住。",
        ],
        focus: "禁令 · 欲望 · 越界",
        media: projectMedia.forbidden,
      },
      {
        id: 'flow',
        no: '02',
        title: 'Flow',
        subtitle: "在迁徙中流动的身体",
        type: "珠宝系列 · 身体佩饰",
        year: '2020',
        cover: '/assets/projects/am-i-lost/cover.jpeg',
        statement: "我把春运的人口流动路线与人体血管图叠在一起，让城市之间的往返在颈部、胸口和四肢上显出形状。",
        details: [
          "春运让我看到，工作、生活和归属并不总在同一个地方。城乡发展的差距，使往返迁徙成为许多人的日常。",
          "以北京和深圳为例，迁入、迁出的路线从城市中心向外延伸，让我想到心脏把血液送往全身。我把这些路线与不同部位的血管图并置，用分支和环形结构做成了佩饰。佩戴者既是独立的个体，也是这场流动中的一个细胞。",
        ],
        focus: "迁徙 · 循环 · 身体",
        media: projectMedia.lost,
      },
      {
        id: 'dantes-game',
        no: '03',
        title: 'Dante’s Game',
        subtitle: "谁来定义理想的身体？",
        type: "参与式表演 · 可穿戴系统",
        year: '2021',
        cover: '/assets/projects/dantes-game/face.jpeg',
        statement: "四位参与者按各自的审美修改我的照片。我把修改过的轮廓做成轻质穿戴物，再请他们带着这些物件进入一场关于比较和交换的游戏。",
        details: [
          "我先用问卷了解人们怎么看自己的五官和身体，以及别人的评价如何影响他们。我设定了一个名叫 Dante 的规则制定者，让原本说不清的审美标准变成可执行的游戏规则。",
          "参与者戴上由他们自己修改的轮廓制成的树脂物件，分别装在头、肩、腰、臀和脚上。游戏分为四个阶段；计分、交换与追逐让个人偏好一步步变成排序和约束。",
        ],
        videoId: 'lQP3Si30ioM',
        focus: "审美标准 · 规训 · 参与式表演",
        media: projectMedia.dante,
      },
      {
        id: 'peeping',
        no: '04',
        title: 'Peeping',
        subtitle: "谁在看，谁被看见？",
        type: "互动佩饰 · 动态装置",
        year: '2021',
        cover: '/assets/projects/peeping/cover.jpg',
        statement: "当有人靠近，佩戴者身上的折纸结构就会展开或收拢。一个通常不被察觉的动作，在这里有了看得见的后果。",
        details: [
          "我想讨论的不是看与不看，而是好奇何时变成窥探。在个人信息越来越容易被掌握的环境里，我用一次面对面的接近来呈现这种变化。",
          "距离传感器感知来人的位置，驱动舵机，让鱼线牵动折纸结构。观看者每靠近一步，佩戴者身上都会发生变化。到这时，看的人也成了作品的一部分。",
        ],
        focus: "隐私 · 凝视 · 感应",
        media: projectMedia.peeping,
      },
    ],
    archiveLabel: '其他作品与荣誉',
    archiveTitle: '其他物件',
    archive: [
      ['跃动', '奥运主题创意物件', '2020 东京奥运·生肖奥运创意展生肖兔主题二等奖', '/assets/projects/other/jump-and-dance.png'],
      ['The Lipsticks', '产品概念', '以模块化结构重构彩妆物件的开启、组合与使用方式', '/assets/projects/other/lipsticks.jpg'],
      ['Silver Bullet', '产品概念', '在精密结构与日常仪式之间展开的彩妆物件', '/assets/projects/other/silver-bullet.jpg'],
    ],
    commercialLabel: "03 / 商业项目",
    commercialTitle: ['形', '随意', '生'],
    displayName: '刘 庄威',
    commercialIntro: "从珠宝、配饰到节日礼盒和可穿戴设备，这些项目记录了我如何把设计推进到打样与生产。",
    commercial: {
      dunhuang: {
        title: 'BJHG × 敦煌博物馆',
        subtitle: "把敦煌图案带进一场新年游戏",
        year: '2025',
        type: '新年礼盒 · 产品与视觉开发',
        body: "这是与敦煌博物馆合作的新年礼盒。我把敦煌图案融入桌游，再把同一套视觉用在配件、包装和成品摄影中，让礼盒拆开后也能玩起来。",
      },
      cap: {
        title: 'Wear for Fun',
        subtitle: "复古运动帽的新比例",
        year: '2025',
        type: '配饰设计 · 产品开发',
        body: "这是一款带复古运动风格的卡车帽。我调整了帽冠的比例、刺绣位置和水洗色泽，并跟进打样与生产细节。",
      },
      ring: {
        title: 'BJ Star Ring',
        subtitle: "把星形收进一枚戒指",
        year: '2025',
        type: '珠宝设计 · 三维开发',
        body: "我把星形收拢成一枚紧凑的戒指，让顺滑的曲面和清晰的轮廓同时保留下来。",
      },
      cat: {
        title: 'Black Cat Earrings',
        subtitle: "会动的黑猫",
        year: '2025',
        type: '珠宝设计 · 产品开发',
        body: "耳环由两部分组成，佩戴时会随着动作轻轻摆动。用很少的线条留住黑猫的神态，也保留一点俏皮。",
      },
      hunger: {
        title: 'Of Hunger AI Earphones',
        subtitle: "石材、声音与佩戴",
        year: '2024',
        type: '供应链协同 · 形态优化 · 生产推进',
        body: "我在灰锆石和虎眼石两个版本的既有方案上，负责与供应商对接、调整外形和佩戴细节，并协助把样品推进到可生产的阶段。",
      },
    },
    practiceLabel: '03 — 创作实践',
    practiceTitle: '以制作与实验为根基的跨领域实践。',
    strengths: [
      ['01', '概念与研究', '将文化观察与社会议题转化为聚焦、原创且可延展的设计命题。'],
      ['02', '材料与制作', '掌握金工、镶嵌、模型制作与混合材料实验，重视触觉、重量和表面细节。'],
      ['03', '三维开发', '使用 Rhino、Shapr3D 与 KeyShot，从草图、原型推进至完整形态与生产沟通。'],
      ['04', '视觉叙事', '通过造型、摄影、表演与空间展示，为物件建立连贯的视觉世界。'],
    ],
    endSmall: "创作委托、品牌合作与工作机会",
    endTitle: ['让新的', '语言', '发生。'],
    email: 'lzw0310lk@gmail.com',
    instagram: 'cheungway_lau',
    copyright: '© 2026 ZHUANGWEI LIU. 版权所有。',
  },
}

Object.assign(copy, buildExtraLocales(copy.en))

const gameplayLocale = { en: 'en', 'zh-CN': 'zh', 'zh-TW': 'zh-Hant', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' }
for (const [lang, locale] of Object.entries(copy)) {
  const { projectIntro, ...project } = afterGameplay[gameplayLocale[lang] || 'en']
  locale.projects = [project, ...locale.projects].map((item, index) => ({ ...item, no: String(index + 1).padStart(2, '0') }))
  locale.projectIntro = projectIntro
}

function GameplayExperience({ project }) {
  const { title, intro, steps } = project.experience
  function jumpToStep(event, number) {
    const destination = document.getElementById(`gameplay-step-${number}`)
    if (!destination) return
    event.preventDefault()
    destination.focus({ preventScroll: true })
    destination.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <section className="gameplay" aria-labelledby="gameplay-experience-title">
      <figure className="gameplay__cover">
        <ProjectImage src={project.cover} alt={project.mediaAlt[0]} loading="eager" decoding="async" />
      </figure>
      <section className="gameplay-narrative" aria-labelledby="gameplay-narrative-title">
        <h2 id="gameplay-narrative-title">{project.narrative.heading}</h2>
        {project.narrative.sections.map(({ heading, body }, index) => (
          <div className="gameplay-narrative__row" key={index}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </div>
        ))}
      </section>
      <header className="gameplay__guide">
        <h2 id="gameplay-experience-title">{title}</h2>
        <p>{intro}</p>
        <ol>
          {steps.map(({ name, verb }, i) => (
            <li key={name}>
              <a href={`#gameplay-step-${i+1}`} onClick={(event) => jumpToStep(event, i+1)}>
                <span>0{i+1}</span><strong>{name}</strong><small>{verb}</small>
              </a>
            </li>
          ))}
        </ol>
      </header>
      {steps.map(({ name, verb, note, photos }, i) => (
        <section className={`gameplay-step gameplay-step--${name.toLowerCase()}`} id={`gameplay-step-${i+1}`} tabIndex={-1} aria-labelledby={`gameplay-heading-${i+1}`} key={name}>
          <header className="gameplay-step__head">
            <span className="gameplay-step__number">0{i+1} / 06</span>
            <h3 id={`gameplay-heading-${i+1}`}>{name} <span>{verb}</span></h3>
            <p>{note}</p>
          </header>
          <div className={`gameplay-step__images gameplay-step__images--${photos.length}`}>
            {photos.map(({ src, alt }) => (
              <figure key={src}>
                <ProjectImage src={src} alt={alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </section>
      ))}
    </section>
  )
}

function Arrow({ direction = 'diagonal' }) {
  return (
    <svg className={`action-arrow action-arrow--${direction}`} aria-hidden="true" focusable="false"
      viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === 'diagonal' ? 'M4 12 12 4M5 4h7v7' : 'M3 8h10m-4-4 4 4-4 4'} />
    </svg>
  )
}

function App() {
  const [lang, setLang] = useState(detectInitialLanguage)
  const [scrolled, setScrolled] = useState(false)
  const [activeCommercial, setActiveCommercial] = useState('hunger')
  const [route, setRoute] = useState(() => window.location.hash)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const t = copy[lang]
  const ui = localeUi[lang]
  const projectRoute = route.match(/^#\/project\/([^/]+)$/)
  const commercialRoute = route.match(/^#\/commercial(?:\/([^/]+))?$/)
  const isProjectIndex = route === '#/projects'
  const isCommercialIndex = route === '#/commercial'
  const commercialTarget = commercialRoute?.[1]
  const isCommercial = Boolean(commercialTarget)
  const activeProjectId = projectRoute?.[1]
  const activeProjectIndex = t.projects.findIndex((project) => project.id === activeProjectId)
  const activeProject = activeProjectIndex >= 0 ? t.projects[activeProjectIndex] : null
  const heroProject = t.projects.find((project) => project.id === 'after-gameplay') || t.projects[0]
  const showcaseProjects = t.projects.filter((project) => project.id !== heroProject.id)
  const projectCount = String(t.projects.length).padStart(2, '0')

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    document.documentElement.lang = ui.htmlLang
    try {
      window.localStorage.setItem('portfolio-language', lang)
    } catch {
      // Keep the selected language for this session if storage is unavailable.
    }
  }, [lang, ui.htmlLang])

  useEffect(() => {
    if (activeProject) document.title = `${activeProject.title} — Zhuangwei Liu`
    else if (isProjectIndex) document.title = `${t.projectsLabel.replace(/^\d+\s*—\s*/, '')} — Zhuangwei Liu`
    else if (isCommercialIndex) document.title = `${ui.commercialTitle} — Zhuangwei Liu`
    else if (isCommercial) document.title = `${ui.commercialTitle} — Zhuangwei Liu`
    else document.title = `Zhuangwei Liu — ${ui.professionalTitle}`
  }, [activeProject, isProjectIndex, isCommercialIndex, isCommercial, t.projectsLabel, ui])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const commercialKeys = ['dunhuang', 'cap', 'ring', 'cat']
  const commercialIndexKeys = ['hunger', 'dunhuang', 'cap', 'ring', 'cat']
  const { index: showcaseIndex, goTo: goToShowcaseSlide, viewportProps: showcaseViewport } = useNativeCarousel(showcaseProjects.length)
  const { index: commercialIndex, goTo: goToCommercialSlide, viewportProps: commercialViewport } = useNativeCarousel(commercialKeys.length)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!isCommercial || !commercialTarget) return
    const timer = window.setTimeout(() => {
      document.getElementById(`commercial-${commercialTarget}`)?.scrollIntoView({ behavior: 'auto' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [isCommercial, commercialTarget])

  useEffect(() => {
    if (!isCommercial) return
    const sections = ['hunger', 'dunhuang', 'cap', 'ring', 'cat']
      .map((key) => document.getElementById(`commercial-${key}`))
      .filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveCommercial(visible.target.id.replace('commercial-', ''))
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, .1, .3] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isCommercial])

  const openHome = (target) => {
    if (!target) {
      goToShowcaseSlide(0, false)
      goToCommercialSlide(0, false)
    }
    if (window.location.hash) history.pushState(null, '', window.location.pathname)
    setRoute('')
    requestAnimationFrame(() => {
      if (typeof target === 'number') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        goToShowcaseSlide(target, true)
      }
      else if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo(0, 0)
    })
  }

  const openProject = (projectId) => {

    window.location.hash = `/project/${projectId}`
  }

  const openProjectIndex = () => {
    window.location.hash = '/projects'
  }

  const openCommercial = (projectId) => {
    const nextHash = projectId ? `#/commercial/${projectId}` : '#/commercial'
    if (window.location.hash === nextHash && projectId) {
      document.getElementById(`commercial-${projectId}`)?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.location.hash = nextHash.slice(1)
  }

  const runMobileNavigation = (action) => {
    setMobileMenuOpen(false)
    action()
  }

  const previousProject = activeProject ? t.projects[(activeProjectIndex - 1 + t.projects.length) % t.projects.length] : null
  const nextProject = activeProject ? t.projects[(activeProjectIndex + 1) % t.projects.length] : null

  return (
    <main
      className={`${lang !== 'en' ? 'cjk' : ''} lang-${lang} ${activeProject ? 'project-page' : isProjectIndex ? 'project-index-page' : isCommercialIndex ? 'commercial-index-page' : isCommercial ? 'commercial-page' : 'home-page'}`}
      onContextMenu={(event) => {
        if (event.target.closest('img, video')) event.preventDefault()
      }}
      onDragStart={(event) => {
        if (event.target.closest('img, video')) event.preventDefault()
      }}
    >
      <LineWaves />
      <header className={`nav ${scrolled ? 'nav--solid' : ''} ${mobileMenuOpen ? 'nav--menu-open' : ''}`}>
        <button
          className={`wordmark ${mobileMenuOpen ? 'is-menu-open' : ''}`}
          onClick={() => {
            if (window.matchMedia('(max-width: 1050px)').matches) {
              setMobileMenuOpen((current) => !current)
            } else {
              openHome()
            }
          }}
          aria-label={ui.mainNavigation}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          ZL<span>®</span><i className="wordmark__menu-mark" aria-hidden="true" />
        </button>
        <nav className="nav__links" aria-label={ui.mainNavigation}>
          <button onClick={() => openHome()}>{t.nav[0]}</button>
          <button onClick={openProjectIndex}>{t.nav[1]}</button>
          <button onClick={() => openCommercial()}>{t.nav[2]}</button>
          <button onClick={() => openHome('about')}>{t.nav[3]}</button>
        </nav>
        <div className="nav__actions">
          <div className="lang" aria-label={ui.language}>
            {languageOptions.map((option) => (
              <button
                className={lang === option.key ? 'active' : ''}
                key={option.key}
                onClick={() => setLang(option.key)}
                title={option.name}
                aria-label={option.name}
                aria-pressed={lang === option.key}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button className="contact-pill" onClick={() => activeProject || isProjectIndex || isCommercialIndex || isCommercial ? openHome('contact') : jump('contact')}>
            {t.contact}<Arrow />
          </button>
        </div>
      </header>

      <button
        className={`mobile-nav__backdrop ${mobileMenuOpen ? 'is-open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-label={ui.closeMenu}
        tabIndex={mobileMenuOpen ? 0 : -1}
      />
      <aside
        className={`mobile-nav ${mobileMenuOpen ? 'is-open' : ''}`}
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-nav__label">ZHUANGWEI LIU / {ui.navigationLabel || ui.mainNavigation}</div>
        <nav aria-label={ui.mainNavigation}>
          {[
            [t.nav[0], () => openHome()],
            [t.nav[1], openProjectIndex],
            [t.nav[2], () => openCommercial()],
            [t.nav[3], () => openHome('about')],
          ].map(([label, action], index) => (
            <button
              key={label}
              onClick={() => runMobileNavigation(action)}
              tabIndex={mobileMenuOpen ? 0 : -1}
            >
              <span>0{index + 1}</span>
              <strong>{label}</strong>
              <i aria-hidden="true"><Arrow /></i>
            </button>
          ))}
        </nav>
        <div className="mobile-nav__footer">
          <span>{t.email}</span>
          <span>© 2026</span>
        </div>
      </aside>

      {activeProject ? (
        <>
          <section className="project-detail">
            <div className="case-study shell">
              <button className="back-link" onClick={openProjectIndex}><Arrow direction="left" />{ui.backProjects}</button>
              <div className="case-study__meta">
                <span>{activeProject.no} / {projectCount}</span>
                <span>{activeProject.type}</span>
                <span>{activeProject.year}</span>
              </div>
              <div className="case-study__intro">
                <div className="case-heading">
                  <ScrollReveal
                    as="h1"
                    lang="en"
                    baseRotation={1.5}
                    blurStrength={6}
                    containerClassName="case-title-reveal"
                  >
                    {activeProject.title}
                  </ScrollReveal>
                  <p>{activeProject.subtitle}</p>
                </div>
                <div>
                  {activeProject.narrative ? (
                    <p className="gameplay-lead">{activeProject.statement}</p>
                  ) : (
                    <ScrollReveal
                      as="p"
                      lang={lang}
                      baseOpacity={0.18}
                      baseRotation={0.8}
                      blurStrength={3}
                      containerClassName="case-copy-reveal"
                      wordAnimationEnd="bottom 72%"
                    >
                      {activeProject.statement}
                    </ScrollReveal>
                  )}
                  <span>{activeProject.focus}</span>
                </div>
              </div>
              {activeProject.details?.length > 0 && (
                <div className="case-study__text">
                  {activeProject.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              )}
              {activeProject.videoId && (
                <section className="case-video" aria-label={`${activeProject.title} · ${ui.gameDocumentation}`}>
                  <div className="case-video__head">
                    <span>{ui.gameDocumentation}</span>
                    <a href={`https://youtu.be/${activeProject.videoId}`} target="_blank" rel="noreferrer">
                      YouTube <Arrow />
                    </a>
                  </div>
                  <div className="case-video__frame">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${activeProject.videoId}?rel=0&modestbranding=1`}
                      title={`${activeProject.title} · ${ui.gameDocumentation}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </section>
              )}
              {activeProject.experience ? <GameplayExperience project={activeProject} /> : (
                <div className={`case-gallery ${activeProject.id === 'flow' ? 'case-gallery--flow' : ''}`}>
                  {activeProject.media.map((image, index) => (
                    <figure className={`gallery-item gallery-item--${galleryLayout(activeProject.id, index)}`} key={image}>
                      <ProjectImage
                        src={image}
                        alt={activeProject.mediaAlt?.[index] || `${activeProject.title} · ${ui.galleryImage} ${index + 1}`}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        decoding="async"
                      />
                    </figure>
                  ))}
                </div>
              )}
              {activeProject.photoCredit && <p className="case-study__credit">{activeProject.photoCredit}</p>}
            </div>
            <nav className="project-detail__next shell" aria-label={ui.projectNavigation}>
              <button onClick={() => openProject(previousProject.id)}>
                <small>{ui.previousProject}</small>
                <strong><Arrow direction="left" />{previousProject.title}</strong>
              </button>
              <button onClick={() => openProject(nextProject.id)}>
                <small>{ui.nextProject}</small>
                <strong>{nextProject.title}<Arrow direction="right" /></strong>
              </button>
            </nav>
          </section>
          <footer className="project-footer shell">
            <span>{t.copyright}</span>
            <a href={`mailto:${t.email}`}>{t.email}<Arrow /></a>
          </footer>
        </>
      ) : isProjectIndex ? (
        <>
          <section className="project-index shell">
            <button className="back-link" onClick={() => openHome()}><Arrow direction="left" />{ui.backHome}</button>
            <div className="section-label">{t.projectsLabel}</div>
            <div className="project-index__heading">
              <h1>{t.nav[1]}</h1>
              <p>{t.projectIntro}</p>
            </div>

            <div className="project-index__grid">
              {t.projects.map((project, index) => (
                <a
                  className={`project-index__card project-index__card--${project.id}`}
                  href={`#/project/${project.id}`}
                  key={project.id}
                >
                  <figure>
                    <ProjectImage src={project.indexCover || project.cover} alt={project.mediaAlt?.[0] || `${project.title} · ${ui.workImage}`} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                    <span className="project-index__shade" />
                    <span className="project-index__number">{project.no} / {projectCount}</span>
                    <span className="project-index__view">{t.view}<Arrow /></span>
                  </figure>
                  <div className="project-index__meta">
                    <div>
                      <h2>{project.title}</h2>
                      <p>{project.subtitle}</p>
                    </div>
                    <span>{project.type}<br />{project.year}</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
          <footer className="project-index__footer shell">
            <span>{t.copyright}</span>
            <a href={`mailto:${t.email}`}>{t.email}<Arrow /></a>
          </footer>
        </>
      ) : isCommercialIndex ? (
        <>
          <section className="project-index commercial-work-index shell">
            <button className="back-link" onClick={() => openHome()}><Arrow direction="left" />{ui.backHome}</button>
            <div className="section-label">{t.commercialLabel}</div>
            <div className="project-index__heading">
              <h1>{ui.commercialTitle}</h1>
              <p>{t.commercialIntro}</p>
            </div>

            <div className="project-index__grid commercial-work-index__grid">
              {commercialIndexKeys.map((key, index) => {
                const item = t.commercial[key]
                const cover = key === 'hunger'
                  ? '/assets/commercial/of-hunger-gray/EN_2d3d56fa-4721-4116-8fa1-5c0ca3db35af.webp'
                  : commercialShowcaseCovers[key]
                return (
                  <a
                    className={`project-index__card commercial-work-index__card commercial-work-index__card--${key}`}
                    href={`#/commercial/${key}`}
                    key={key}
                  >
                    <figure>
                      <ProjectImage src={cover} alt={item.title} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                      <span className="project-index__shade" />
                      <span className="project-index__number">0{index + 1} / 05</span>
                      <span className="project-index__view">{ui.viewCommercial}<Arrow /></span>
                    </figure>
                    <div className="project-index__meta">
                      <div>
                        <h2>{item.title}</h2>
                        <p>{item.subtitle}</p>
                      </div>
                      <span>{item.type}<br />{item.year}</span>
                    </div>
                  </a>
                )
              })}
            </div>
          </section>
          <footer className="project-index__footer shell">
            <span>{t.copyright}</span>
            <a href={`mailto:${t.email}`}>{t.email}<Arrow /></a>
          </footer>
        </>
      ) : isCommercial ? (
        <>
          <section className="commercial-page__hero shell">
            <button className="back-link" onClick={() => openCommercial()}><Arrow direction="left" />{ui.backCommercial}</button>
            <div className="section-label">{t.commercialLabel}</div>
            <div className="commercial-page__heading">
              <ScrollReveal as="h1" lang={lang} baseRotation={1.4} blurStrength={5}>
                {t.commercialTitle.join(lang === 'en' ? ' ' : '')}
              </ScrollReveal>
              <p>{t.commercialIntro}</p>
            </div>
          </section>

          <nav className="commercial-index shell" aria-label={ui.commercialIndex}>
            {[
              ['hunger', 'Of Hunger'],
              ['dunhuang', ui.dunhuang],
              ['cap', 'Wear for Fun'],
              ['ring', 'BJ Star Ring'],
              ['cat', 'Black Cat'],
            ].map(([key, label], index) => (
              <a
                className={activeCommercial === key ? 'active' : ''}
                key={key}
                href={`#/commercial/${key}`}
              >
                <span>0{index + 1}</span>{label}
              </a>
            ))}
          </nav>

          <section className="commercial-cases shell">
            <article className="commercial-case commercial-case--hunger" id="commercial-hunger">
              <div className="commercial-case__intro">
                <span>01 / {ui.wearableTechnology}</span>
                <ScrollReveal as="h2" lang={lang} baseRotation={1} blurStrength={4}>
                  {t.commercial.hunger.title}
                </ScrollReveal>
                <small>{t.commercial.hunger.type} · {t.commercial.hunger.year}</small>
                <p>{t.commercial.hunger.body}</p>
              </div>
              <div className="hunger-editorial">
                <div className="hunger-editorial__heroes">
                  <figure><ProjectImage src={commercialMedia.hunger[1]} alt={`Of Hunger · ${ui.grayZircon} · ${ui.campaign}`} loading="lazy" /></figure>
                  <figure><ProjectImage src={commercialMedia.hunger[6]} alt={`Of Hunger · ${ui.tigersEye} · ${ui.campaign}`} loading="lazy" /></figure>
                </div>
                <div className="hunger-editorial__pairs">
                  {[[0, 5], [2, 7], [3, 8], [4, 9]].map((pair, index) => (
                    <div className="hunger-editorial__pair" key={pair.join('-')}>
                      <span>0{index + 1} / {ui.grayZircon} / {ui.tigersEye}</span>
                      <figure><ProjectImage src={commercialMedia.hunger[pair[0]]} alt={`${ui.grayZircon} · ${ui.comparison} ${index + 1}`} loading="lazy" /></figure>
                      <figure><ProjectImage src={commercialMedia.hunger[pair[1]]} alt={`${ui.tigersEye} · ${ui.comparison} ${index + 1}`} loading="lazy" /></figure>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="commercial-case" id="commercial-dunhuang">
              <div className="commercial-case__intro">
                <span>02 / {ui.brandCollaboration}</span>
                <ScrollReveal as="h2" lang={lang} baseRotation={1} blurStrength={4}>
                  {t.commercial.dunhuang.title}
                </ScrollReveal>
                <small>{t.commercial.dunhuang.type} · {t.commercial.dunhuang.year}</small>
                <p>{t.commercial.dunhuang.body}</p>
              </div>
              <div className="commercial-gallery commercial-gallery--dunhuang">
                {commercialMedia.dunhuang.map((image, index) => (
                  <figure key={image} className={index === 0 || index === 5 ? 'commercial-gallery__wide' : ''}>
                    <ProjectImage src={image} alt={`${t.commercial.dunhuang.title} ${index + 1}`} loading="lazy" />
                  </figure>
                ))}
              </div>
            </article>

            {[
              ['cap', `03 / ${ui.accessory}`, commercialMedia.cap],
              ['ring', `04 / ${ui.jewelry}`, commercialMedia.ring],
              ['cat', `05 / ${ui.jewelry}`, commercialMedia.cat],
            ].map(([key, number, media]) => {
              const item = t.commercial[key]
              return (
                <article className={`commercial-case commercial-case--${key}`} id={`commercial-${key}`} key={key}>
                  <div className="commercial-case__intro">
                    <span>{number}</span>
                    <ScrollReveal as="h2" lang={lang} baseRotation={.8} blurStrength={3}>
                      {item.title}
                    </ScrollReveal>
                    <small>{item.type} · {item.year}</small>
                    <p>{item.body}</p>
                  </div>
                  <div className={`commercial-gallery commercial-gallery--${key}`}>
                    {media.map((image, index) => (
                      <figure key={image}>
                        <ProjectImage src={image} alt={`${item.title} ${index + 1}`} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                </article>
              )
            })}

          </section>

          <footer className="commercial-footer shell" id="commercial-contact">
            <p>{t.endSmall}</p>
            <a href={`mailto:${t.email}`}>{t.email}<Arrow /></a>
            <span>{t.copyright}</span>
          </footer>
        </>
      ) : (
      <>
      <section
        className="showcase-scroll"
        id="top"
      >
        <div className="showcase-scroll__sticky">
          <div className="showcase-track carousel-viewport" {...showcaseViewport}>
            <div className={`hero hero--${heroProject.id} showcase-panel`} inert={showcaseIndex !== 0}>
              <a className="hero__hit" href={`#/project/${heroProject.id}`} aria-hidden="true" tabIndex={-1} draggable="false" />
              <ProjectImage
                className="hero__video"
                src={heroProject.cover}
                alt={heroProject.mediaAlt?.[0] || heroProject.title}
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero__motion" />
              <div className="hero__veil" />
              <div className="hero__content shell">
                <p className="kicker">{heroProject.type} · {heroProject.year}</p>
                <h1>{heroProject.title}</h1>
                <p className="hero__project-subtitle">{heroProject.subtitle}</p>
                <div className="hero__actions">
                  <a className="hero__action hero__action--primary" href={`#/project/${heroProject.id}`} draggable="false">{ui.viewProject}<Arrow /></a>
                  <a className="hero__action" href="#/projects" draggable="false">{ui.browseWorks}<Arrow /></a>
                </div>
              </div>
              <div className="hero__foot shell">
                <span>{t.swipe}</span>
                <span className="scroll-line" />
                <span>ZHUANGWEI LIU / 2026</span>
              </div>
            </div>

            {showcaseProjects.map((project, index) => (
              <a
                className={`project-slide project-slide--${project.id} showcase-panel`}
                key={project.id}
                inert={showcaseIndex !== index + 1}
                href={`#/project/${project.id}`}
                aria-label={`${t.view}: ${project.title}`}
                draggable="false"
              >
                <div className="project-slide__frame">
                  <ProjectImage src={project.cover} alt={`${project.title} · ${ui.workImage}`} loading={index === 0 ? "eager" : "lazy"} fetchPriority="low" decoding="async" />
                  <div className="project__shade" />
                  <div className="project__top">
                    <span>{String(index + 2).padStart(2, '0')} / {projectCount}</span>
                    <span>{project.type} · {project.year}</span>
                  </div>
                  <div className="project__bottom">
                    <div className="project__title">
                      <h3>{project.title}</h3>
                      <p>{project.subtitle}</p>
                    </div>
                    <span className="project__link">{t.view}<Arrow /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <button
            className="showcase-arrow showcase-arrow--left"
            onClick={() => goToShowcaseSlide(showcaseIndex - 1, true)}
            disabled={showcaseIndex === 0}
            aria-label={ui.previousSlide}
          ><Arrow direction="left" /></button>
          <button
            className="showcase-arrow showcase-arrow--right"
            onClick={() => goToShowcaseSlide(showcaseIndex + 1, true)}
            disabled={showcaseIndex === showcaseProjects.length}
            aria-label={ui.nextSlide}
          ><Arrow direction="right" /></button>

          <div className="project-scroll__ui shell">
            <div className="project-scroll__count">
              <strong>{`0${showcaseIndex + 1}`}</strong>
              <span>/ {projectCount}</span>
            </div>
            <div className="project-scroll__dots" aria-label={ui.showcaseSlides}>
              <button
                className={showcaseIndex === 0 ? 'active' : ''}
                onClick={() => goToShowcaseSlide(0, true)}
                aria-label={`${ui.goTo} ${heroProject.title}`}
              ><i /></button>
              {showcaseProjects.map((project, index) => (
                <button
                  key={project.id}
                  className={showcaseIndex === index + 1 ? 'active' : ''}
                  onClick={() => goToShowcaseSlide(index + 1, true)}
                  aria-label={`${ui.goTo} ${project.title}`}
                ><i /></button>
              ))}
            </div>
            <span className="project-scroll__hint">
              {ui.explore}
            </span>
          </div>
        </div>
      </section>

      <section
        className="commercial-showcase"
        id="commercial-showcase"
      >
        <div className="commercial-showcase__track carousel-viewport" {...commercialViewport}>
          <a
            className="commercial-intro showcase-panel"
            inert={commercialIndex !== 0}
            href="#/commercial/hunger"
            aria-label={`${ui.viewProject}: ${t.commercial.hunger.title}`}
            draggable="false"
          >
            <ProjectImage
              className="commercial-intro__image"
              src="/assets/commercial/of-hunger-gray/EN3_c73a1336-fbdd-4dde-a571-0451af475a90.webp"
              alt={`Of Hunger · ${ui.grayZircon} · ${ui.wornEarphones}`}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
            <div className="commercial-intro__veil" />
            <div className="shell commercial-intro__inner">
              <div className="section-label">{t.commercialLabel} · 01 / 05 · {t.commercial.hunger.year}</div>
              <div className="commercial-intro__title">
                <h2>{t.commercial.hunger.title}</h2>
                <p>{t.commercial.hunger.subtitle}</p>
              </div>
              <div className="commercial-intro__foot">
                <p>{t.commercialIntro}</p>
                <span className="commercial-intro__link">
                  {ui.viewHunger}<Arrow />
                </span>
              </div>
            </div>
          </a>

          {commercialKeys.map((key, index) => {
            const item = t.commercial[key]
            return (
              <a
                className={`commercial-slide commercial-slide--${key} showcase-panel`}
                inert={commercialIndex !== index + 1}
                key={key}
                href={`#/commercial/${key}`}
                draggable="false"
              >
                <div className="commercial-slide__frame">
                  <ProjectImage src={commercialShowcaseCovers[key]} alt={item.title} loading="lazy" decoding="async" />
                  <div className="project__shade" />
                  <div className="project__top">
                    <span>0{index + 2} / 05</span>
                    <span>{item.type} · {item.year}</span>
                  </div>
                  <div className="project__bottom">
                    <div className="project__title">
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                    </div>
                    <span className="project__link">
                      {ui.viewCommercial}<Arrow />
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
        <button
          className="showcase-arrow showcase-arrow--left"
          onClick={() => goToCommercialSlide(commercialIndex - 1)}
          disabled={commercialIndex === 0}
          aria-label={ui.previousSlide}
        ><Arrow direction="left" /></button>
        <button
          className="showcase-arrow showcase-arrow--right"
          onClick={() => goToCommercialSlide(commercialIndex + 1)}
          disabled={commercialIndex === commercialKeys.length}
          aria-label={ui.nextSlide}
        ><Arrow direction="right" /></button>
        <div className="commercial-showcase__ui shell">
          <span>{commercialIndex === 0 ? '01 / 05' : `0${commercialIndex + 1} / 05`}</span>
          <div className="project-scroll__dots">
            {Array.from({ length: commercialKeys.length + 1 }, (_, index) => (
              <button
                key={index}
                className={commercialIndex === index ? 'active' : ''}
                onClick={() => goToCommercialSlide(index)}
                aria-label={`${ui.goTo} ${ui.commercialTitle} ${index + 1}`}
              ><i /></button>
            ))}
          </div>
        </div>
      </section>

      <section className="about shell section" id="about">
        <div className="section-label">{t.aboutLabel}</div>
        <div className="about__intro">
          <ScrollReveal
            as="h2"
            lang={lang}
            baseRotation={2}
            blurStrength={6}
            containerClassName="about-title-reveal"
          >
            {t.aboutTitle}
          </ScrollReveal>
          <div className="about__copy">
            <span className="availability"><i />{t.based}</span>
          </div>
        </div>

        <div className="profile-grid">
          <figure className="portrait">
            <ProjectImage src="/assets/profile-zhuangwei.png" alt={ui.portrait} loading="lazy" decoding="async" />
            <figcaption>{t.displayName}</figcaption>
          </figure>
          <div className="profile-narrative">
            <div className="profile-statement">
              <p>{t.aboutBody}</p>
              <p>{t.aboutSecond}</p>
            </div>
            <div className="experience">
              <div className="experience__head">
                <span>{t.experience}</span>
                <span>CV / 01—04</span>
              </div>
              {t.exp.map((item, i) => (
                <div className="experience__row" key={item[0]}>
                  <span>0{i + 1}</span>
                  <strong>{item[0]}<small>{item[1]}</small></strong>
                  <time>{item[2]}</time>
                </div>
              ))}
            </div>
            <section className="autobiography">
              <div className="autobiography__label">
                <span>{ui.personalStatement}</span>
                <span>01—07</span>
              </div>
              <ScrollReveal as="h3" lang={lang} baseRotation={1} blurStrength={4}>
                {t.autobiographyTitle}
              </ScrollReveal>
              <div className="autobiography__body">
                {t.autobiography.map((paragraph, index) => (
                  <p key={paragraph}><sup>0{index + 1}</sup>{paragraph}</p>
                ))}
              </div>
            </section>
            <div className="profile-contact" id="contact">
              <div>
                <span>{t.endSmall}</span>
                <strong>{ui.getInTouch}</strong>
              </div>
              <div className="profile-contact__links">
                <a href={`mailto:${t.email}`}>{t.email}<Arrow /></a>
                <a href={`https://www.instagram.com/${t.instagram}/`} target="_blank" rel="noreferrer">
                  Instagram / @{t.instagram}<Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="profile-footer">
          <span>{t.copyright}</span>
          <button onClick={() => jump('top')}>{ui.backToTop} ↑</button>
        </div>
      </section>
      </>
      )}
    </main>
  )
}

export default App
