import { afterGameplay } from './afterGameplay'
import { buildExtraLocales, localeUi } from './locales'

const projectMedia = {
  // Omit near-duplicate exports. The higher-resolution runway pair is below.
  forbidden: [
    ...['01.png','02.png','03.png','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg']
      .map((file) => `/assets/projects/forbidden-fruit/gallery/${file}`),
  ],
  lost: [
    ...['01.jpeg', '02.jpeg', '04.jpeg', '08.jpeg', '03.jpeg', '05.jpeg', '06.jpeg', '07.jpeg',
      '09.jpeg', '10.jpeg', '11.jpeg', '14.jpeg', '15.jpg', '16.jpg']
      .map((file) => `/assets/projects/am-i-lost/gallery/${file}`),
    '/assets/projects/am-i-lost/runway-01.JPG',
    '/assets/projects/am-i-lost/runway-02.JPG',
    '/assets/projects/am-i-lost/gallery/17.jpg',
    '/assets/projects/am-i-lost/gallery/18.jpg',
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

export const copy = {
  en: {
    nav: ['Home', 'Selected Work', 'Commercial', 'About'],
    contact: 'Contact',
    eyebrow: 'Jewelry · Fashion Artefacts · Contemporary Art',
    aboutTitle: 'Between the intimacy of jewelry and the scale of performance.',
    aboutBody: 'I often start with a small gesture. A finger stops short of a sharp point. A hand keeps clicking after a game ends. I make jewelry and objects to find out what happens in the space between a feeling and a movement.',
    aboutSecond: 'I studied jewelry and product design in Beijing and continued my practice in London. In the studio I move between metalwork, model making and performance. Working with manufacturers brings a different set of questions. How much can a curve change before an object feels different in the hand?',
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
    projects: [
      {
        id: 'forbidden-fruit',
        title: 'Forbidden Fruit',
        subtitle: 'Desire Beneath Prohibition',
        type: 'Wearable Object · Jewelry',
        year: '2021',
        cover: '/assets/projects/forbidden-fruit/cover.png',
        statement: 'How close would you bring a sharp point to a surface you want to touch? A pink apple rests between two hands. As the fingers draw closer, the jewelry turns curiosity into a small risk.',
        details: [
          'I started with a question about how films and games reach audiences in China. What happens when a work intended for adults becomes inaccessible to everyone? I kept coming back to the curious pull of something I had been told to leave alone.',
          'I drew and collaged apples, then brought a sharp point close to an inflated balloon. The moment before contact held my attention. I carried that tension into a ring, a pointed wire and the taut, polished surface of a fruit.',
        ],
        focus: 'Prohibition · Curiosity · Tension',
        media: projectMedia.forbidden,
      },
      {
        id: 'flow',
        title: 'Flow',
        subtitle: 'Bodies in Constant Transit',
        type: 'Jewelry Collection · Body Objects',
        year: '2020',
        cover: '/assets/projects/am-i-lost/cover.jpeg',
        statement: 'I traced the journeys people make across China for the Spring Festival and laid them over drawings of blood vessels. In Flow, routes between cities branch across a collarbone, a wrist and the fingers of a hand.',
        details: [
          'The annual rush to get home for the Spring Festival makes a distance visible. For many travellers, the place they find work and the place they call home are hundreds of kilometres apart. The same journey repeats every year.',
          'Migration data from Beijing and Shenzhen forms central, radial networks that resemble a heart pumping blood through the body. I compared these maps with vessels in the heart, lungs, shoulders, arms, wrists and fingers, then developed an organic vocabulary of branching and circulation. Each wearer becomes both an individual body and one moving cell within a larger social system.',
        ],
        focus: 'Migration · Circulation · Body',
        media: projectMedia.lost,
      },
      {
        id: 'dantes-game',
        title: 'Dante’s Game',
        subtitle: 'Who Defines the Perfect Body?',
        type: 'Participatory Performance · Wearable System',
        year: '2021',
        cover: '/assets/projects/dantes-game/face.jpeg',
        statement: 'Four people edited photographs of my face and body to fit their idea of beauty. I made their changes in resin and invited them to wear the results in a game of pursuit.',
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
        title: 'Peeping',
        subtitle: 'The Distance Between Looking and Being Seen',
        type: 'Interactive Wearable · Kinetic Object',
        year: '2021',
        cover: '/assets/projects/peeping/cover.jpg',
        statement: 'Move closer to the wearer and the paper folds behind their head begin to open. Watching someone changes what they wear, and gives away the position of the person looking.',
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
    commercialIntro: 'From embroidery placement on a cap to the fit of a stone-set earphone, these projects trace my work with brands, sample makers and suppliers.',
    commercial: {
      dunhuang: {
        title: 'BJHG × Dunhuang Museum',
        subtitle: 'Rituals Reimagined',
        year: '2025',
        type: 'New Year Gift Set · Product & Visual Development',
        body: 'Open the New Year gift box and a board game unfolds. I carried motifs from Dunhuang across the board, playing pieces and packaging, then followed the set through sampling and photography.',
      },
      cap: {
        title: 'Wear for Fun',
        subtitle: 'An Attitude in Motion',
        year: '2025',
        type: 'Accessory Design · Product Development',
        body: 'I worked on the proportions of this trucker cap, from the curve of the peak to the placement of the embroidery, and followed the colour through sampling and production.',
      },
      ring: {
        title: 'BJ Star Ring',
        subtitle: 'A Symbol in Orbit',
        year: '2025',
        type: 'Jewelry Design · 3D Development',
        body: 'I shaped a star around the finger in 3D. Its points fold into the band, so a turn of the hand reveals the outline in the reflections.',
      },
      cat: {
        title: 'Black Cat Earrings',
        subtitle: 'A Character in Motion',
        year: '2025',
        type: 'Jewelry Design · Product Development',
        body: 'A black cat peers over a silver star. The earring separates into two parts so the silhouette moves as the wearer turns their head.',
      },
      hunger: {
        title: 'Of Hunger AI Earphones',
        subtitle: 'Stone, Sound and Body',
        year: '2024',
        type: 'Supply-chain Coordination · Form Refinement · Production Development',
        body: 'For the Grey Zircon and Tiger’s Eye editions, my role centred on translating an existing design direction into a more resolved product—coordinating suppliers, refining form and fit, and supporting the path from sample to production.',
      },
    },
    strengths: [
      ['01', 'Concept & Research', 'Turning cultural observation and social questions into focused, original design propositions.'],
      ['02', 'Material & Making', 'Metal craft, stone setting, model making and mixed-material testing with attention to tactility and finish.'],
      ['03', '3D Development', 'Rhino, Shapr3D and KeyShot—from sketch and prototype to resolved form and production communication.'],
      ['04', 'Visual Narrative', 'Building a coherent world around an object through styling, photography, performance and spatial display.'],
    ],
    endSmall: 'For commissions, collaborations and opportunities',
    email: 'lzw0310lk@gmail.com',
    instagram: 'cheungway_lau',
    copyright: '© 2026 ZHUANGWEI LIU. ALL RIGHTS RESERVED.',
  },
  zh: {
    nav: ["首页", "精选作品", "商业项目", "关于我"],
    contact: "联系我",
    eyebrow: '珠宝 · 时尚物件 · 当代艺术',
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
    projects: [
      {
        id: 'forbidden-fruit',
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
    strengths: [
      ['01', '概念与研究', '将文化观察与社会议题转化为聚焦、原创且可延展的设计命题。'],
      ['02', '材料与制作', '掌握金工、镶嵌、模型制作与混合材料实验，重视触觉、重量和表面细节。'],
      ['03', '三维开发', '使用 Rhino、Shapr3D 与 KeyShot，从草图、原型推进至完整形态与生产沟通。'],
      ['04', '视觉叙事', '通过造型、摄影、表演与空间展示，为物件建立连贯的视觉世界。'],
    ],
    endSmall: "创作委托、品牌合作与工作机会",
    email: 'lzw0310lk@gmail.com',
    instagram: 'cheungway_lau',
    copyright: '© 2026 ZHUANGWEI LIU. 版权所有。',
  },
}

Object.assign(copy, buildExtraLocales(copy.en))

const covers = {
  'forbidden-fruit': '/assets/projects/forbidden-fruit/gallery/07.jpg',
  'after-gameplay': '/assets/projects/after-gameplay/interval-grip.jpg',
  flow: '/assets/projects/am-i-lost/gallery/02.jpeg',
  'dantes-game': '/assets/projects/dantes-game/face.jpeg',
  peeping: '/assets/projects/peeping/cover.jpg',
}

export const pad = n => String(n).padStart(2, '0')
const commercialOrder = ['hunger', 'dunhuang', 'ring', 'cat', 'cap']
const hungerPairs = [1, 6, 0, 5, 2, 7, 3, 8, 4, 9]
for (const [lang, t] of Object.entries(copy)) {
  const [fruit, ...others] = t.projects
  t.projects = [fruit, afterGameplay[lang], ...others].map((item, index) => ({
    ...item, no: pad(index + 1), hero: covers[item.id], indexCover: item.id === 'forbidden-fruit' ? item.media.at(-1) : item.cover, href: '#/project/' + item.id,
  }))
  t.commissions = commercialOrder.map((id, i) => ({
    ...t.commercial[id], id, no: pad(i + 1), href: '#/commercial/' + id,
    cover: commercialShowcaseCovers[id],
    media: id === 'hunger' ? hungerPairs.map(j => commercialMedia.hunger[j]) : commercialMedia[id],
  }))
  t.lang = lang
  t.ui = localeUi[lang]
}
