import { WorkItem } from '@/types/content';

// ============================================================
// 作品集数据：src/data/works.ts
//
// 字段说明：
//   id               序号，不重复即可
//   title            作品名称
//   slug             网址后缀，英文+短横线
//   tagline          一句话定位
//   summary          精简摘要（用于列表卡片正面）
//   coverImage       封面图，放 public/images/ 后写 '/images/xxx.webp'
//   category         分类：'医药合规工具' | '本地 AI 工作流'
//   scenario         使用场景
//   painPoint        一线痛点
//   offlineSolution  离线方案
//   practicalValue   实际价值
//   tags             展示标签与技术栈标签数组
//   link             可选，作品在线链接
//   background       项目背景
//   solutions        解决方案步骤数组
//   previewImage     可选，效果截图
//   previewCaption   可选，截图下方的说明文字
// ============================================================

export const WORK_ITEMS: WorkItem[] = [
  {
    id: '1',
    title: '物料批号打印助手',
    slug: 'batch-label-printer',
    tagline: '面向车间与放行岗位的批号标签防呆打印工具。',
    summary:
      '纯本地运行，无需联网或上传任何内部物料数据；将固定格式模板化并内置基础校对逻辑，录入关键批号信息即可一键生成标准打印排版。',
    coverImage: '/images/work-batch-label-printer-cover-v2.webp',
    category: '医药合规工具',
    scenario:
      '日常发放物料合格证与批号标签时，把「手工反复录入 + 按经验算份数 + 逐张调整打印排版」收束为本地一键防呆输出。',
    painPoint:
      '日常发放物料合格证与批号标签时，手工反复录入极易看花眼出错，每次调整打印排版也耗费大量琐碎时间。',
    offlineSolution:
      '纯本地运行，无需联网或上传任何内部物料数据；将固定格式模板化并内置基础校对逻辑，录入关键批号信息即可一键生成标准打印排版。',
    practicalValue:
      '把原本容易出人为差错的重复录入变成“填数即打”，既守住质量追溯的准确性底线，又大幅压缩放行前的机械核对耗时。',
    tags: ['医药合规工具', '本地运行', 'Python', 'COM 自动化', 'SQLite'],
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
    tagline: '专为医药 QA/QC 与一线人员打造的离线法规题库。',
    summary:
      '全离线 Android 应用，题库完全打包在本地，断网秒开。内置 1,259 道精选题目，覆盖《药品管理法》、中国 GMP 及附录、EU GMP、美国 cGMP 与 ICH 指南。',
    coverImage: '/images/work-gmp-quiz-cover-v4.webp',
    category: '医药合规工具',
    scenario:
      '车间与 QA 同事很难专门抽时间啃厚重 PDF。这个全离线 App 把 1,259 道法规题打包进本地，断网秒开，碎片时间随手刷题复盘。',
    painPoint:
      '医药法规体系庞杂，日常复习或迎检自查时，在手机上翻厚重的 PDF 极不方便，且车间现场往往没有稳定网络。',
    offlineSolution:
      '全离线 Android 应用，题库完全打包在本地，断网秒开。内置 1,259 道精选题目，覆盖《药品管理法》、中国 GMP 及附录、EU GMP、美国 cGMP 与 ICH 指南。',
    practicalValue:
      '把动辄数百页的法规文件拆解成碎片时间就能刷的交互题库，无论在车间间隙还是通勤路上都能随时巩固条款，告别“找文件五分钟、看条款十秒钟”。',
    tags: ['医药合规工具', 'Android 全离线', 'Capacitor', 'localStorage'],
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
  {
    id: '3',
    title: '京医顺行',
    slug: 'jingyi-shunxing',
    tagline: '纯离线本地排程与可控 AI 协同的就诊时间轴工具。',
    summary:
      '纯离线运行、不联网不上传，本地规则引擎先锁定就诊时间轴，再通过脱敏剪贴板与外部大模型协作校验。',
    coverImage: '/images/work-jingyi-shunxing-cover.webp',
    category: '离线工具',
    scenario:
      '号挂上了，院区、放号时间、住哪片、地铁怎么换、等号那几个小时怎么过，把本地确定性排程与可控 AI 协同结合起来。',
    tags: ['离线工具', 'Android 全离线', '隐私脱敏', '结果校验'],
    background:
      '带家人去北京看病，最费劲的不是挂号，而是挂号之后的一串事：院区对不对、住哪片、地铁怎么换、等待就诊的几个小时如何安排。信息散落在多个 App 里，每次都要临时拼接。\n\n这个纯离线的安卓 App 把医院、交通、住宿片区和医保指南放进安装包，用一句话生成就诊时间轴，不联网也能把关键信息查清楚。',
    solutions: [
      {
        step: 1,
        title: '纯离线，装上就能用',
        description:
          '36 家三甲医院、顺路点位、住宿片区和交通枢纽全部打包进安装包，App 不申请网络权限：不联网、不上传、不弹广告。',
      },
      {
        step: 2,
        title: '一句话生成就诊时间轴',
        description:
          '说一句“明天去协和看病，玩 2 天，带老人少走路”，App 会把日期、医院、天数和步行偏好拆成条件：先占住就诊时间，再在空档安排顺路点位；时间冲突或院区对不上时直接提示，不硬排。',
      },
      {
        step: 3,
        title: '隐私默认收着',
        description:
          '复制给 AI 改写的行程会自动隐去医院名与病情，剪贴板内容默认不预览；AI 返回的结果会逐一核对候选 ID，清单外的信息明确拦截，减少模型编造带来的风险。',
      },
      {
        step: 4,
        title: '老人也看得清、听得懂',
        description:
          '大字模式会同步放大字体和按钮；整天行程支持离线中文语音朗读，语速可从 0.75 倍开始调整，等待就诊时按一下就能听。',
      },
      {
        step: 5,
        title: '不联网也能把流程串起来',
        description:
          '挂号、路线、住宿、火车和异地医保入口按场景集中；已安装对应 App 时直接跳转，没有则退回网页。还能根据放号规则生成提前提醒，并写入系统日历。',
      },
    ],
    previewImage: '/images/work-jingyi-shunxing-shot-01.webp',
    previewCaption: '首页查医院、行程时间轴、离线语音与隐私设置（真机截图）',
    previews: [
      {
        image: '/images/work-jingyi-shunxing-shot-02.webp',
        caption: '医保异地备案提示与北京主要交通枢纽的离线信息',
      },
    ],
  },
];
