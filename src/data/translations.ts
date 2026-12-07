import { projects } from './projects'
import { skillCategories } from './skills'
import { courses } from './education'

export const en = {
  name: 'Guanyuhan Yang',
  pageTitle: 'Guanyuhan Yang — Computer Vision & Open Source',
  description:
    'Computer science student at SUSTech. Exploring computer vision, open-source engineering, and applied AI. Class of 2027.',
  skip: 'Skip to content',
  nav: ['Work', 'Experience', 'About', 'Life', 'Contact'],
  contactAction: 'Let’s talk',
  menuOpen: 'Open navigation',
  menuClose: 'Close navigation',
  navLabel: 'Main navigation',
  home: 'Guanyuhan Yang · Back to home',
  hero: {
    intro: 'GUANYUHAN YANG · COMPUTER SCIENCE, SUSTECH',
    title: ['Code. Explore.', 'Stay curious.'],
    description:
      'Turning ideas into things that work.\nExploring computer vision, open source, and the world beyond.',
    work: 'Explore my work',
    location: 'Shenzhen · SUSTech · Class of 2027',
    photoAlt: 'A scuba diver beneath a vast school of fish',
    photoTitle: 'A different perspective.',
    photoNote: 'A little further from the familiar.',
    photoLink: 'Beyond the screen',
    focus: ['COMPUTER VISION', 'OPEN SOURCE', 'APPLIED AI'],
  },
  work: {
    kicker: 'SELECTED WORK',
    title: 'Ideas are a start.\nHere’s what I built.',
    description:
      'From upstream contributions to real-world systems. A few things I’ve put into practice.',
    all: 'More on GitHub',
    detail: 'Behind the build',
    source: 'Explore the contribution',
    merged: '5 merged pull requests · OpenCV organization',
    sceneLeft: 'Extract features',
    sceneMiddle: 'Find connections',
    sceneRight: 'Build together',
    replay: 'Replay matching',
    concept: 'Feature matching · conceptual visualization',
    footnote:
      'Open-source status last verified on Sep 8, 2026. Results describe each project’s own test environment. Visuals are conceptual; expand each project for technical details and sources.',
  },
  experience: {
    kicker: 'EXPERIENCE',
    title: 'Out of the sandbox.\nInto the real world.',
    description:
      'Learning what it takes to make technology useful, dependable, and understandable.',
    company: 'Sinexcel',
    companyChinese: '盛弘电气',
    role: 'AI Operations Intern',
    date: 'Jun — Jul 2026',
    location: 'Shenzhen · Summer internship',
    responsibilities: [
      {
        title: 'Real-time voice',
        text: 'Helped shape voice input, structured information capture, and follow-up questions. Tested real-time communication, interruptions, and error handling.',
      },
      {
        title: 'Enterprise agents',
        text: 'Supported agent integration and configuration checks, with attention to source citations, traceable evidence, and clear task boundaries.',
      },
      {
        title: 'Knowledge systems',
        text: 'Organized materials across formats, maintaining sources, versions, and scope to support retrieval and future updates.',
      },
    ],
    technologies: 'Node.js · WebSocket · AudioWorklet · Knowledge organization',
    openSource: 'OpenCV contributor',
    openSourceDescription:
      '2025 — 2026 · Deep feature matching, inference correctness, and regression tests',
    contributions: 'View merged contributions',
  },
  about: {
    kicker: 'THE PERSON BEHIND THE CODE',
    title: 'Learn deeply.\nKeep an open mind.',
    description:
      'I’m a computer science undergraduate at Southern University of Science and Technology, working toward the class of 2027.',
    bio: 'I’m interested in how machines understand images and human motion—and how good research becomes reliable software. I like reproducible experiments, thoughtful engineering, and a new perspective now and then.',
    portraitAlt: 'Guanyuhan Yang on a tennis court beneath a pink evening sky',
    education: 'EDUCATION',
    school: 'SUSTech',
    schoolFull: 'Southern University of Science and Technology',
    major: 'Undergraduate · Computer Science and Technology',
    date: 'Sep 2023 — Present · Shenzhen',
    honor: 'Outstanding Student, 2024',
    research: 'CURRENT INTERESTS',
    researchTitle: 'Visual understanding.\nEfficient inference.',
    researchDescription:
      'Exploring human motion representations, gait recognition, and robustness in complex scenes. Starting with reproducible baselines and connecting research to deployment.',
    interests: ['Computer vision', 'Human motion', 'Edge intelligence'],
    coursesTitle: 'THE FOUNDATIONS',
    courses: [
      'Algorithm Design & Analysis',
      'Computer Networks',
      'Database Systems',
      'Computer Systems',
      'Artificial Intelligence',
      'Deep Learning',
      'Advanced Programming',
      'Computer Organization',
    ],
  },
  skills: {
    kicker: 'MY TOOLKIT',
    title: 'Know the principles.\nChoose the right tools.',
    description: 'Used in projects. Understood through practice.',
    categories: [
      { title: 'Languages', items: ['Java', 'Python', 'C/C++', 'SQL', 'JavaScript', 'Verilog'] },
      {
        title: 'Frameworks & libraries',
        items: ['Spring Boot', 'PyTorch', 'OpenCV', 'Node.js', 'TensorRT', 'ONNX Runtime'],
      },
      {
        title: 'Tools & environments',
        items: ['Git/GitHub', 'Linux', 'PostgreSQL', 'JUnit', 'Gradle/Maven', 'Docker'],
      },
      {
        title: 'Foundations',
        items: [
          'Algorithms & data structures',
          'OOP & design patterns',
          'RESTful APIs',
          'Deep learning',
          'Computer vision',
          'Embedded systems',
        ],
      },
    ],
    languages: 'Languages I speak',
    languageItems: [
      { name: 'Chinese', level: 'Native' },
      { name: 'English', level: 'CET-6' },
    ],
  },
  gallery: {
    kicker: 'OUTSIDE THE SCREEN',
    title: 'Life doesn’t fit\ninside a screen.',
    description:
      'A little sea air. A new encounter. Some time in the mountains. Curiosity comes along.',
    photos: [
      {
        title: 'Follow the ocean.',
        label: 'OCEAN',
        alt: 'Preparing to snorkel in clear blue water',
      },
      {
        title: 'Find a new perspective.',
        label: 'DISCOVERY',
        alt: 'Guanyuhan at an exhibition beside a large sculptural installation',
      },
      {
        title: 'Take the scenic route.',
        label: 'OUTDOORS',
        alt: 'Skiing among snow-covered trees',
      },
      {
        title: 'Meet a different world.',
        label: 'UNDERWATER',
        alt: 'A shark swimming past the underwater camera; original camera mark retained',
      },
    ],
  },
  contact: {
    kicker: 'SOMETHING IN MIND?',
    title: 'Let’s make\nsomething matter.',
    description: 'An internship, a project, or a good conversation about technology and the world.',
    action: 'Say hello',
    copy: 'Copy email',
    copied: 'Copied',
    copySuccess: 'Email copied. I look forward to hearing from you.',
    copyFailure:
      'Automatic copying is unavailable. Select or long-press the email address to copy it.',
  },
  footer: { motto: 'Built with care. Driven by curiosity.', top: 'Back to top' },
}

export const zh: typeof en = {
  ...en,
  name: '杨官宇涵',
  pageTitle: '杨官宇涵 · 计算机视觉与开源工程',
  description:
    '杨官宇涵，南方科技大学计算机科学与技术专业 2027 届本科生。探索计算机视觉、开源工程与 AI 应用。',
  skip: '跳到主要内容',
  nav: ['作品', '经历', '关于', '生活', '联系'],
  contactAction: '一起聊聊',
  menuOpen: '打开导航菜单',
  menuClose: '关闭导航菜单',
  navLabel: '主要导航',
  home: '杨官宇涵 · 返回首页',
  hero: {
    intro: '杨官宇涵 · 南方科技大学 · 计算机科学与技术',
    title: ['认真创造。', '好奇不止。'],
    description: '把想法变成可运行的作品。\n探索计算机视觉、开源软件，也探索屏幕之外的世界。',
    work: '探索我的作品',
    location: '深圳 · 南方科技大学 · 2027 届',
    photoAlt: '潜水者从庞大的鱼群下游过',
    photoTitle: '换一个角度，看世界。',
    photoNote: '向熟悉的世界，再走远一点。',
    photoLink: '屏幕之外',
    focus: ['计算机视觉', '开源工程', 'AI 应用'],
  },
  work: {
    kicker: 'SELECTED WORK',
    title: '想法只是开始。\n这是我的一些实现。',
    description: '从上游开源贡献，到具体场景里的系统。让探索变成可以被使用的东西。',
    all: '在 GitHub 查看更多',
    detail: '实现背后',
    source: '查看这份贡献',
    merged: '5 个已合并 PR · OpenCV 组织',
    sceneLeft: '提取特征',
    sceneMiddle: '找到连接',
    sceneRight: '共同构建',
    replay: '重播匹配过程',
    concept: '特征匹配 · 概念示意',
    footnote:
      '开源状态核验于 2026.09.08；实验指标限于各项目测试环境。图形为技术概念示意，详情与公开来源可展开查看。',
  },
  experience: {
    kicker: 'EXPERIENCE',
    title: '走出实验。\n走进真实场景。',
    description: '在真实的问题里，学习让技术变得有用、可靠，也容易理解。',
    company: '盛弘电气',
    companyChinese: 'SINEXCEL',
    role: 'AI 运营实习生',
    date: '2026.06 — 2026.07',
    location: '深圳 · 暑期实习',
    responsibilities: [
      {
        title: '实时语音交互',
        text: '参与语音输入、结构化信息整理与缺失字段追问的交互梳理，验证实时通信、打断与异常处理。',
      },
      {
        title: '企业智能体',
        text: '参与机器人接入与配置验证，关注资料引用、证据追溯和任务边界，让回答有依据、输出可核验。',
      },
      {
        title: '知识库建设',
        text: '参与跨格式资料的分类与结构化整理，维护来源、版本和适用范围，支持后续检索与更新。',
      },
    ],
    technologies: 'Node.js · WebSocket · AudioWorklet · 知识组织',
    openSource: 'OpenCV 开源贡献者',
    openSourceDescription: '2025 — 2026 · 深度特征匹配、推理正确性与回归测试',
    contributions: '查看已合并贡献',
  },
  about: {
    kicker: 'THE PERSON BEHIND THE CODE',
    title: '保持深入。\n也保持开放。',
    description: '我是南方科技大学计算机科学与技术专业的本科生，预计于 2027 年毕业。',
    bio: '关注机器如何理解图像与人体运动，也关心研究如何成为可靠的软件。喜欢可复现的实验、经过打磨的工程实现，也愿意随时换一个角度看世界。',
    portraitAlt: '杨官宇涵在粉色晚霞下的网球场上',
    education: '教育背景',
    school: '南方科技大学',
    schoolFull: 'Southern University of Science and Technology',
    major: '计算机科学与技术 · 本科',
    date: '2023.09 — 至今 · 深圳',
    honor: '2024 年度优秀学生',
    research: '正在深入的方向',
    researchTitle: '视觉理解。\n高效推理。',
    researchDescription:
      '关注人体运动表征、步态识别与复杂场景下的鲁棒性，希望从可复现的基线出发，连接视觉研究和实际部署。',
    interests: ['计算机视觉', '人体运动表征', '边缘智能'],
    coursesTitle: '知识的底座',
    courses,
  },
  skills: {
    kicker: 'MY TOOLKIT',
    title: '理解原理。\n熟悉工具。',
    description: '在项目中使用，在实践中学习。',
    categories: skillCategories,
    languages: '语言能力',
    languageItems: [
      { name: '中文', level: '母语' },
      { name: '英文', level: 'CET-6' },
    ],
  },
  gallery: {
    kicker: 'OUTSIDE THE SCREEN',
    title: '屏幕之外。\n也有热爱。',
    description: '去看海，去山野，去看未曾见过的新事物。好奇心一路同行。',
    photos: [
      { title: '向海而行。', label: 'OCEAN', alt: '戴着潜水面镜，在海边准备出发' },
      { title: '与新事物相遇。', label: 'DISCOVERY', alt: '在展览空间与大型人物装置合影' },
      { title: '留一点时间给山野。', label: 'OUTDOORS', alt: '在白雪覆盖的树林间滑雪' },
    ],
  },
  contact: {
    kicker: '下一件有意思的事',
    title: '一起做点\n值得做的事。',
    description: '实习机会、项目合作，或是关于技术与山海的一次交流。',
    action: '给我写封邮件',
    copy: '复制邮箱',
    copied: '已复制',
    copySuccess: '邮箱已复制，期待你的来信。',
    copyFailure: '暂时无法自动复制，请长按或选中邮箱地址进行复制。',
  },
  footer: { motto: '认真构建，保持好奇。', top: '回到顶部' },
}

export const englishProjects = [
  {
    ...projects[0],
    title: 'Deep feature matching.\nNative to OpenCV.',
    summary:
      'Bringing ALIKED and LightGlue into OpenCV’s native APIs—with model loading, regression tests, and examples. From an experimental pipeline to reusable open-source infrastructure.',
    metric: { value: '5', label: 'merged PRs · OpenCV organization' },
    highlights: [
      'Native APIs: integrated ALIKED and LightGlue into the Feature2D / DescriptorMatcher interfaces. Main feature PR #28986 was merged in June 2026.',
      'Inference correctness: fixed a size-1 tensor broadcast assertion and type semantics in ONNX Gather → Cast graph simplification, through PRs #28692 and #29621.',
      'Reproducible tests: registered models and reference data in opencv_extra for feature and ONNX regression tests, through PRs #1366 and #1400.',
      'Early evaluation: compared SIFT + FLANN and SuperPoint + LightGlue on the project’s Apple M2 / RTX 4060 setup. RANSAC inlier ratio was 78.71% on the standard image pair. This is a project experiment, not a universal performance guarantee.',
      'Ongoing work: the DISK + LightGlue extension remains under review and is excluded from the merged results.',
    ],
    links: projects[0].links?.map((link, i) => ({
      ...link,
      label: [
        'Native API #28986',
        'Broadcast fix #28692',
        'Type semantics #29621',
        'Test data #1366',
        'Regression model #1400',
        'Under review #29392',
      ][i],
    })),
  },
  {
    ...projects[1],
    title: 'A connected view\nof research.',
    summary:
      'A relational system for exploring papers, authors, and citations. Search connections and run multidimensional analysis where the data lives.',
    metric: { value: '15', label: 'relational tables · course project' },
    highlights: [
      'Helped design the database schema and core business APIs, including 15 relational tables and an entity-relationship model.',
      'Used recursive CTEs in PostgreSQL to traverse citation networks and find the shortest academic connection between authors.',
      'Combined JOINs and CTEs for impact factors, funded papers, and keyword trends, pushing aggregation into the database.',
      'Used JWT / RBAC, JDBC transactions, and exception rollback for permissions and consistent batch writes.',
    ],
  },
  {
    ...projects[2],
    title: 'Small device.\nReal-time movement.',
    summary:
      'Offline pose estimation on Jetson Nano. Turning human keypoints into practical interactions—from cursor control to page turning.',
    metric: { value: '14–16', label: 'FPS · measured on the project device' },
    highlights: [
      'Deployed a ResNet18-based pose-estimation model through a PyTorch → ONNX → TensorRT pipeline.',
      'Used FP16 and serialized engines to increase inference from approximately 8 FPS to 14–16 FPS on the project’s Jetson Nano.',
      'Decoupled camera capture, preprocessing, inference, and postprocessing rates to reduce accumulated video-buffer latency.',
      'Mapped keypoints to interaction gestures, using hysteresis and adaptive filtering to reduce jitter.',
    ],
  },
  {
    ...projects[3],
    title: 'Questions in.\nPatterns out.',
    summary:
      'A complete StackOverflow analysis pipeline, from API collection and cleanup to tag aggregation, trends, and a web interface.',
    metric: { value: 'MVC', label: 'layered architecture · course project' },
    highlights: [
      'Collected and cleaned JSON from the StackExchange API, persisting the data with Spring Data JPA.',
      'Combined SQL / JPA prequeries with Java Stream processing for tag categories and vote and comment trends.',
      'Organized application logic with MVC and RESTful APIs for a multidimensional analysis interface.',
    ],
  },
]
