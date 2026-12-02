import { WorkItem } from '@/types/content';

// ============================================================
// 作品集数据：复制本文件全部内容，替换 GitHub 仓库里的 src/data/works.ts
//
// 每个作品 = 一个对象 { ... }，新增作品就再加一个对象
//
// 字段说明：
//   id          序号，不重复即可
//   title       作品名称
//   slug        网址后缀，英文+短横线
//   summary     一句话简介
//   coverImage  封面图，放 public/images/ 后写 '/images/xxx.webp'
//   scenario    使用场景（一句话说明这个作品解决什么问题）
//   tags        技术/工具标签数组
//   link        可选，作品在线链接，没有就把整行删掉
//   background  项目背景，一段文字
//   solutions   解决方案步骤数组，每步三行：step 序号、title 小标题、description 说明
//   previewImage    可选，效果截图，放 public/images/ 后写 '/images/xxx.webp'
//   previewCaption  可选，截图下方的说明文字
// ============================================================

export const WORK_ITEMS: WorkItem[] = [
  {
    id: '1',
    title: '物料批号打印助手',
    slug: 'batch-label-printer',
    summary: '输入一批物料批号，自动查台账、算份数、批量打印物料合格证。',
    coverImage: '/images/work-batch-label-printer-cover-v2.webp',
    category: '效率工具',
    scenario:
      '仓库物料入库合格时要贴合格证，「手动录入 + 按经验数算份数 + 一张张套模板打印」压缩成一次点击。',
    tags: ['Python', 'Tkinter', 'openpyxl', 'COM 自动化', 'SQLite', 'PyInstaller'],
    background:
      '仓库每件入库的物料合格都要贴一张物料合格证。原本的做法看着报告书手动输入进场批号、原厂批号、有效期，根据数量按经验决定打几份。每天几十个批物料个批号，光录入和算份数就要十几分钟，还容易输错批号、算错份数——合格证打错算错是日常里经常有的差错。',
    solutions: [
      {
        step: 1,
        title: '台账自动解析',
        description:
          '输入批号后自动定位对应的共享台账文件并解析出全部字段，同一文件只打开一次即可完成全部批号解析，连号不再反复读盘；支持区间简写，也兼容 WPS 私有加密台账。',
      },
      {
        step: 2,
        title: '份数按规则计算',
        description:
          '件数低于阈值时按「件数 + 1」，超过阈值按重量或件数除以基量向上取整，规则表可按料号单独配置，不再依赖个人经验；并设份数上限，避免异常数据算出天文数字。',
      },
      {
        step: 3,
        title: '保格式批量打印',
        description:
          '用 COM 在后台驱动 Excel / WPS 填充用户上传的 {占位符} 模板，字体、边框、合并单元格和打印区域全部原样保留；批量打印合并成单个打印作业一次提交。',
      },
      {
        step: 4,
        title: '留痕与稳定性',
        description:
          '每次打印自动入库，可按批号 / 料号 / 名称检索、重打并导出 Excel。解析、打印、导出全部走后台线程，COM 调用带超时看门狗，界面不再被 Office 卡死拖住。',
      },
    ],
    previewImage: '/images/work-batch-label-printer-shot-01.webp',
    previewCaption: '粘贴批号：支持整列粘贴与区间简写，自动展开为逐个批号',
    previews: [
      {
        image: '/images/work-batch-label-printer-shot-02.webp',
        caption: '自动解析台账：批号、料号、有效期、数量与份数集中到一张可编辑表格',
      },
      {
        image: '/images/work-batch-label-printer-shot-03.webp',
        caption: '模板管理：上传 Excel 模板后即可使用，并校验所需占位符',
      },
      {
        image: '/images/work-batch-label-printer-shot-04.webp',
        caption: '打印留痕：历史记录支持查询、重打与导出，降低错贴后的追溯成本',
      },
      {
        image: '/images/work-batch-label-printer-shot-05.webp',
        caption: '最终输出：保留原模板格式的物料合格证',
      },
    ],
  },
  {
    id: '2',
    title: '药品 GMP 刷题',
    slug: 'gmp-quiz',
    summary:
      '把 1,259 道 GMP 法规题装进一部可以离线刷题的手机，用碎片时间完成练习、错题复盘和模拟考。',
    coverImage: '/images/work-gmp-quiz-cover-v4.webp',
    category: '学习工具',
    scenario:
      '车间与 QA 同事很难专门抽时间啃法规。这个 App 把题库放进手机，让等公交车、睡觉前的碎片时间也能随手刷两道。',
    tags: ['HTML/CSS/JS', 'Capacitor', 'Android', 'localStorage', '离线可用'],
    background:
      '干质量这行，药品管理法、中国 GMP、EU GMP、美国 cGMP、ICH 九类法规堆在一起，条文又多又碎。对着干巴巴的法规 PDF 死磕实在太枯燥，在车间也不方便打开电脑翻文件，于是干脆把条文拆解成 1,259 道练习题，做成一部不联网也能随时刷的安卓 App。',
    solutions: [
      {
        step: 1,
        title: '先把题库做成可追溯的数据',
        description:
          '每道题都记录题型、章节、正确答案、解析和法规出处。解析尽量保留法规原文，错了可以顺着条款号翻回去，而不是只记住一个答案。',
      },
      {
        step: 2,
        title: '用一套轻量前端撑起完整 App',
        description:
          '界面用 HTML/CSS/JS 编写，判分、错题、收藏和学习记录都放在前端处理，再通过 Capacitor 套上安卓壳。页面轻、改起来直接，也不需要额外维护一套复杂的移动端框架。',
      },
      {
        step: 3,
        title: '把离线可用作为硬要求',
        description:
          '题库直接打进安装包，学习进度写入 localStorage，不依赖账号和服务器。断网、信号差都不会打断练习，打开手机就能继续上次的位置。',
      },
      {
        step: 4,
        title: '让解析真的能帮助理解',
        description:
          '专业英文配〔译注〕并支持一键关闭；答题后展示准确解析、法规原文和条款来源。考试模式默认关闭中文译注，尽量贴近真实读题环境。',
      },
      {
        step: 5,
        title: '模拟考按真实节奏设计',
        description:
          '100 题、45 分钟、60 分及格，交卷后统一判分。答题卡可以跳题并标记未答状态，做完一场就知道自己的时间分配和薄弱章节在哪里。',
      },
    ],
    previewImage: '/images/work-gmp-quiz-shot-01.webp',
    previewCaption: '首页：四种练习模式、法规专题和最近学习数据集中在同一屏',
    previews: [
      {
        image: '/images/work-gmp-quiz-shot-02.webp',
        caption: '答题与解析：中文译注可切换，错题能直接对应法规原文',
      },
      {
        image: '/images/work-gmp-quiz-shot-03.webp',
        caption: '模拟考与错题本：答题卡、成绩页和错题归档形成完整练习闭环',
      },
    ],
  },
];
