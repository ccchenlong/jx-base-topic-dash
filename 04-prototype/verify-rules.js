#!/usr/bin/env node
/**
 * verify-rules.js —— 原型口径规则校验（build-2.14.0 · PRD v2.2.0 · N4 r34 展示字段与模板调整轮）
 * 用法：node verify-rules.js [index.html 路径]
 * 流程：无头 Chrome/Edge 渲染 → 四个渲染面（总览 / 管理页 接入·成果·服务三模块，?page=manage&mt=n）
 *       → R-01–R-36 断言（渲染 DOM 管界面展示 / 源码管数据常量与机制）+ 模板 v2.1 结构断言（verify_tpl.py）
 * 规则来源：03-prd.md v2.2.0 第二部分业务规则 R-01–R-17（编号段 F-201–F-232）
 *          + G40 裁决 B 的 6 条修改意见（R-18–R-23）+ G41 裁决 B 的 10 条修改意见（R-24–R-33）
 *          + G42 界面优化意见（R-34–R-36）+ G43 八条意见（R-37–R-42）+ G44 五条意见（R-43–R-46）
 *          + G45 五条意见（R-47–R-51：R1 9卡+接入分析 / R3 两栏 / R4 互换 / R5 主副分层 / mgTabs 按钮式）
 *          + G46 两条意见（R-47 改写删接入分析面板 + R-52 R3 左栏补 目录分布/数据量分布）
 *          + G47 批注 + r30–r32 结构调整（R-52 改写为最终两面板 + 六库卡按库四要素验收；
 *            R-23/35/38/39/41/44/48/49 同步到 .ovgov 1fr/1.5fr 与去重后的 R4 结构）
 *          + r34 用户指令（R-53 新增：接入增三列 / 供数单位 8 列 / 治理与服务列删减 / 模板 v2.2 18-17-20；
 *            R-09/11/15/25/30/41/42/46 断言同步）
 *          + G42 裁决 B 的界面优化意见（R-34–R-36：色彩统一 / KPI 层级 / 重复模块归并）
 * r25 优化：色彩体系统一为 4 色相（蓝阶/橙阶/绿红语义/中性灰，删除紫青）、hero 28px / mini 17px 层级强化、
 *   归并重复模块（stat4x / qhi / svchero / 管理页统计格删除，服务成效改正常率环，明细表所属库改文本+色点）、
 *   r24 十条意见仍全部保持（5 hero / 版本隐藏 / gvol / 全局轮播 / 说明移标题后 / 顶栏居中）。
 * 断言对象：统一标签体系（F-201/R-16）、四级呈现、完整接口明细（R-04）、结果数据版三 sheet 导入链路
 *   （18/17/20 字段）、聚合引擎自洽（C-09/R-12）、三连击分页面（R-14）、分页不轮播（R-17）
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const file = path.resolve(process.argv[2] || path.join(__dirname, 'index.html'));
const BROWSERS = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];
const CHROME = BROWSERS.find(p => fs.existsSync(p));
if (!CHROME) { console.error('未找到 Chrome/Edge'); process.exit(2); }

/* 1) 源码口径 */
const src = fs.readFileSync(file, 'utf8');

/* 2) 渲染口径：四个渲染面，headless 偶发时序抖动时每面最多重试 2 次（仅重试渲染信号，不掩盖断言失败） */
function dump(url) {
  for (let i = 0; i < 2; i++) {
    try {
      const out = execFileSync(CHROME, [
        '--headless=new', '--disable-gpu', '--virtual-time-budget=8000',
        '--window-size=1920,1080', '--hide-scrollbars', '--dump-dom', url,
      ], { timeout: 120000, maxBuffer: 64 * 1024 * 1024 }).toString('utf8');
      if (out.includes('id="ovKpis"') || out.includes('id="mgBody"')) return out.replace(/<script[\s\S]*?<\/script>/gi, '');
    } catch (e) { /* retry */ }
  }
  console.error('渲染失败：' + url);
  process.exit(2);
}
const base = 'file:///' + file.replace(/\\/g, '/');
const ov = dump(base);
const mg0 = dump(base + '?page=manage&mt=0');
const mg1 = dump(base + '?page=manage&mt=1');
const mg2 = dump(base + '?page=manage&mt=2');

/* 3) 模板结构断言（R-15）：调起 verify_tpl.py（openpyxl 解压断言） */
let tplMsg = '';
let tplOk = true;
try {
  tplMsg = execFileSync('python', [path.join(__dirname, 'templates', 'verify_tpl.py')],
    { timeout: 60000, maxBuffer: 8 * 1024 * 1024 }).toString('utf8').trim();
} catch (e) {
  tplOk = false;
  tplMsg = (e.stdout && e.stdout.toString()) || e.message;
}

/* 4) 复用断言素材 */
const tmHtml = (src.match(/topMenu\.innerHTML='([^']*)'/) || [])[1] || '';
const bodyOf = d => (d.match(/<div id="mgBody">([\s\S]*?)<\/section>/) || [])[1] || '';
const kHero = d => (d.match(/class="kcard hero"/g) || []).length;
const kMini = d => (d.match(/class="kcard mini"/g) || []).length;
const UNITS = ['省公安厅', '省民政厅', '省市场监管局', '省发改委', '省自然资源厅', '省人社厅', '省税务局', '省法院', '省住建厅', '省卫健委'];

const RULES = [
  { id: 'R-01', name: '双口径并列不调平',
    doc: '六库身份卡呈现台账态分库实绩：主指标 接入数据量（大数字+占全区比）+ 副指标 3 项（接入目录数/治理后数据量/场景服务项）+ 目录贡献条（r28 A1 主副分层）；清单态「应建 134 条」口径归档不再并列展示，双口径不做加减调平、不互相推算（PRD v2.2.0 / R-01 · r27 方案 A 重写 · r28 A1）',
    test: () => ov.includes('接入数据量') && ov.includes('治理后数据量') && ov.includes('场景服务项') && ov.includes('接入目录数') && ov.includes('占全区') && src.includes('AGG.acc.byLib') && src.includes('不参与调平') },
  { id: 'R-02', name: '未知≠0，不得推算',
    doc: '未填报项显示“—”或“待补充”，不得用其他数量推算（PRD v2.2.0 / R-02）',
    test: () => mg1.includes('—') && ![ov, mg0, mg1, mg2].some(d => d.includes('undefined') || d.includes('NaN')) },
  { id: 'R-03', name: '数值精确到个位',
    doc: '汇总数值精确到个位（千分位），不折算万/亿（PRD v2.2.0 / R-03）',
    test: () => ov.includes('98,927,536') && ov.includes('6,766,960') },
  { id: 'R-04', name: '接口调用明细（废止子集口径 · r26 更名）',
    doc: '接口明细全量展示，全站不出现「TOP5」口径字样（PRD v2.2.0 / R-04，G37 用户指令④）',
    test: () => ov.includes('<span class="ht">接口调用明细<span class="hint">') && ov.includes('全量 10 条') && !ov.includes('TOP5') && !mg2.includes('TOP5') && (src.match(/TOP5/g) || []).length === 1 },
  { id: 'R-05', name: '成果/服务聚合全量',
    doc: '治理成果与场景服务均由明细聚合并全量展示（PRD v2.2.0 / R-05）',
    test: () => ov.includes('<span class="kt">治理成果</span>') && ov.includes('<span class="kt">场景服务</span>') && mg1.includes('全量 25 条') && mg2.includes('全量 19 条') && mg0.includes('全量 22 条') && src.includes('runAgg()') },
  { id: 'R-06', name: '规划场景不展示',
    doc: '规划中场景不展示，仅展示已登记场景服务（PRD v2.2.0 / R-06）',
    test: () => !ov.includes('规划中场景') && !mg2.includes('规划中场景') && mg2.includes('未发布') },
  { id: 'R-07', name: '登记与执行分开呈现',
    doc: '治理登记类与成果执行类分区独立呈现（r24 重组为 5 hero + 6 mini，不混算）（PRD v2.2.0 / R-07）',
    test: () => ['接入数据量', '治理后数据量', '治理成果', '修复数据问题', '政务服务调用', '场景服务'].every(k => ov.includes('<span class="kt">' + k + '</span>')) && kHero(ov) === 9 && kMini(ov) === 0 },
  { id: 'R-08', name: '供数单位去重计数',
    doc: '供数单位按责任主体去重计数，且与明细单位一一对应（PRD v2.2.0 / R-08）',
    test: () => !ov.includes('<span class="kt">供数单位</span>') && mg0.includes('供数单位汇总') && src.includes('units:new Set()') && UNITS.every(u => mg0.includes(u)) },
  { id: 'R-09', name: '版本标识隐藏 + 拉伸铺满',
    doc: '页面携带唯一版本号 build-2.14.0（界面隐藏，G41 意见2）且 1920×1080 宽高双向拉伸铺满视口（PRD v2.2.0 / R-09）',
    test: () => src.includes('id="buildTag">build-2.14.0') && (src.match(/build-2\.14\.0/g) || []).length >= 6 && /\.buildtag\{[^}]*display:none/.test(src) && ov.includes('id="buildTag">build-2.14.0') && src.includes('scale(${sx},${sy})') },
  { id: 'R-10', name: '导入入口默认隐藏（三连击唤起）',
    doc: '导入入口不在界面常驻展示，默认隐藏，由三连击唤起（PRD v2.2.0 / R-10）',
    test: () => ov.includes('id="impPanel"') && !ov.includes('impPanel" style="display:flex') && !ov.includes('id="topMenu" style="display:flex') && src.includes('#impPanel{position:fixed') },
  { id: 'R-11', name: '导入校验（必填/枚举/数值/查重/更新定位）',
    doc: '导入按字段字典校验必填、枚举、数值；v2.2 记录编号移出模板——同名同库记录按填报值更新、新名称新增，编号由系统按 SJ-/ZL-/CJ- 前缀自动生成（PRD v2.2.0 / R-11 · r34）',
    test: () => src.includes('应为数字') && src.includes('应为 ') && src.includes('文件内重复') && src.includes('x.name===item.name&&x.lib===item.lib') && src.includes("PFX={'数据接入':'SJ','治理成果':'ZL','场景服务':'CJ'}") && src.includes('按填报值<b>更新</b>') },
  { id: 'R-12', name: '模拟数据自洽（汇总=分项之和，含治理后数据量）',
    doc: '任何汇总数等于明细聚合；r24 治理后数据量由 MOCK_ACH gvol 字段聚合（r27 扩充后 26 条，合计 91,925,000），作废记录不参与统计（PRD v2.2.0 / R-12 · C-09）',
    test: () => ov.includes('<span class="kt">治理后数据量</span>') && mg1.includes('91,925,000') && ov.includes('data-to="91925000"') && ov.includes('data-to="22"') && ov.includes('data-to="25"') && ov.includes('data-to="19"') && mg0.includes('作废记录留痕不参与统计') && src.includes("r.st!=='作废'") && src.includes('H.gvol+=Number(r.gvol)||0') && (src.match(/,gvol:\d+,time:'/g) || []).length === 26 },
  { id: 'R-13', name: '双口径数据轨（源码级）',
    doc: '平台汇总一律由明细聚合生成（C-09）；r23 移除口径披露条后，机制由源码断言保证（PRD v2.2.0 / R-13）',
    test: () => src.includes('C-09') && src.includes('平台汇总一律由明细聚合生成') && src.includes('window.AGG=') && src.includes("r.st!=='作废'") && !src.includes('id="ovMeta"') },
  { id: 'R-14', name: '三连击分页面 + 弹窗分流',
    doc: '总览空白区三连击唤出分页面菜单（仅 2 项），管理页三连击唤出导入面板（导入 + 模板）（PRD v2.2.0 / R-14，G40 意见 2）',
    test: () => src.includes("topMenu.id='topMenu'") && src.includes("impPanel.id='impPanel'") && src.includes('_hideClicks>=3') && src.includes('已开启分页面菜单') && src.includes('已开启导入面板') && (tmHtml.match(/<button/g) || []).length === 2 && !src.includes('tmImp') && !src.includes('tmTpl') && src.includes('⬆ Excel 导入') && src.includes('⬇ 下载导入模板') && src.includes("if(currentPage==='page-manage')") && src.includes("impPanel.style.display=show?'flex':'none'") && src.includes("topMenu.style.display=show?'flex':'none'") },
  { id: 'R-15', name: '字段字典与聚合口径（结果数据版 v2.2）',
    doc: '导入按三 sheet 字段字典映射（数据接入 18 / 治理成果 17 / 场景服务 20，r34 移除字段不残留），治理数据量(条)→gvol 天然对齐；平台汇总由聚合引擎生成（PRD v2.2.0 / R-15 · F-223 · r34）',
    test: () => src.includes("'存储总量(GB)':'gb'") && src.includes("'成果类型':'atype'") && src.includes("'治理数据量(条)':'gvol'") && src.includes("'服务接口名称':'name'") && src.includes("'所属库':'lib'") && tplOk && tplMsg.includes('TEMPLATE-OK') },
  { id: 'R-16', name: '统一标签体系（10 类标签族）',
    doc: '10 类标签族全站唯一样式（.tagx），标签即筛选器（PRD v2.2.0 / R-16 · F-201）',
    test: () => (src.match(/label:'[^']+',\s*map:/g) || []).length === 10 && src.includes('.tagx{') && ov.includes('class="tagx"') && mg0.includes('class="chip on"') },
  { id: 'R-17', name: '全量明细展示 + 分页不轮播',
    doc: '明细不截断，分页（20/页）+ 标签筛选 + 搜索承载；分页区不轮播，轮播仅作用于滚动内容区（PRD v2.2.0 / R-17，G41 意见7）',
    test: () => src.includes('const PAGE_SIZE=20') && mg0.includes('全量 22 条 · 第 1 / 2 页') && !src.includes('startCarousel') && src.includes('pagerHTML') && src.includes('startAutoRoll') },

  /* ===== G40 用户裁决 B 的 6 条修改意见验收（R-18–R-23） ===== */
  { id: 'R-18', name: '意见① 首页去红框内容 + 整页排版重构',
    doc: '三段链路带 / 口径披露条 / 面包屑 / demo-tag 彻底移除；首页重构为结论条 + 5+6 KPI + 治理主区 + 服务区 + 六库身份卡五区网格（G40-1，r24 KPI 由 4+6 升级 5+6）',
    test: () => !src.includes('id="ovChain"') && !src.includes('id="ovMeta"') && !src.includes('PAGE_META') && !src.includes('id="crumb"') && !ov.includes('class="demo-tag"') && !src.includes('class="demo-tag"') && src.includes('.ovwrap{') && ['class="ovwrap"', 'class="ovlead pv" id="ovLead"', 'class="ovkpi" id="ovKpis"', 'class="ovgov" id="ovGov"', 'class="ovsvc" id="ovSvc"', 'id="ovCards"'].every(k => ov.includes(k)) && kHero(ov) === 9 && kMini(ov) === 0 },
  { id: 'R-19', name: '意见② 三连击弹窗分流',
    doc: '总览三连击弹窗仅「数据总览 / 数据管理」两项；导入与下载模板入口仅由管理页三连击弹窗唤起（G40-2）',
    test: () => (tmHtml.match(/<button/g) || []).length === 2 && tmHtml.includes('数据总览') && tmHtml.includes('数据管理') && !tmHtml.includes('导入') && !tmHtml.includes('模板') && !src.includes('tmImp') && !src.includes('tmTpl') && src.includes('⬆ Excel 导入') && src.includes('⬇ 下载导入模板') },
  { id: 'R-20', name: '意见③ 数据接入页去标签/小标题 + Tab 居中',
    doc: '管理页三模块去掉「数据管理」标签与模块小标题（h3），Tab 胶囊绝对居中于 subnav；总览隐藏 subnav 并把 48px 还给内容（G40-3）',
    test: () => src.includes('#mgTabs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)') && src.includes('_stage.dataset.page=') && src.includes('#stage[data-page="overview"] .subnav{display:none}') && [mg0, mg1, mg2].every(d => !d.includes('<h3') && !bodyOf(d).includes('数据管理')) },
  { id: 'R-21', name: '意见④ 治理成果页分布/矩阵重构',
    doc: '成果类型分布改堆叠条 + 图例行 + 工作量格（消除留白）；成果矩阵改 6 行紧凑表格（消除拥挤）；面板 4:6 分栏（G40-4）',
    test: () => mg1.includes('成果类型分布') && mg1.includes('六库治理贡献') && mg1.includes('class="stackbar"') && mg1.includes('class="libmatrix') && !mg1.includes('class="grp6"') && (mg1.match(/class="gcard /g) || []).length >= 6 && src.includes('.panels2x{') && src.includes('grid-template-rows:44px 44px 306px minmax(0,1fr)') },
  { id: 'R-22', name: '意见⑤ 场景服务页分布/矩阵重构',
    doc: '服务类型分布改堆叠条 + 图例行 + 效能格（消除留白）；服务分析矩阵改紧凑表格（消除拥挤）；完整接口调用明细仍保留（G40-5）',
    test: () => mg2.includes('服务类型分布') && mg2.includes('六库服务分析') && mg2.includes('class="stackbar"') && mg2.includes('class="libmatrix') && !mg2.includes('class="grp6"') && (mg2.match(/class="gcard /g) || []).length >= 6 && mg2.includes('<span class="ht">接口调用明细<span class="hint">') && mg2.includes('全量 10 条') },
  { id: 'R-23', name: '意见⑥ 政务汇报视角：治理成效最大化（r25 去重简化）',
    doc: '结论条一句话交代家底与成效；治理成效独占 .ovwrap 第三行（310px 主区）：四类成果构成 / 六库贡献排名两面板（G40-6；r25 归并重复模块；r28 移除三项达标；r32 删除与下方六库卡重复的目录分布模块后收敛为两面板 1fr/1.5fr；r33 按 G47 批注删除「沉淀文档另计」hint）',
    test: () => ov.includes('全省数据资源一本账') && ov.includes('治理成果 · 四类成果构成') && !ov.includes('沉淀文档另计') && ov.includes('六库治理贡献排名') && !ov.includes('接入数据目录分布') && ov.includes('class="govtypes"') && !ov.includes('class="qfill"') && !ov.includes('class="qhi"') && src.includes('grid-template-rows:46px 122px 310px 280px 144px') },

  /* ===== G41 用户裁决 B 的 10 条修改意见验收（R-24–R-33） ===== */
  { id: 'R-24', name: '意见1 接入数据量与治理后数据量并列展示',
    doc: 'KPI 由 4 hero 升级 5 hero：新增「治理后数据量」（MOCK_ACH 补 gvol 字段、runAgg 聚合 H.gvol / byLib.gvol），与「接入数据量」并列；CSS 网格经 r28 5+4+分析面板、r29 恢复 5+4 满铺（G41-1 · r28 · r29）',
    test: () => kHero(ov) === 9 && kMini(ov) === 0 && ov.includes('<span class="kt">接入数据量</span>') && ov.includes('<span class="kt">治理后数据量</span>') && ov.includes('data-to="91925000"') && src.includes('.ovkpi{display:grid;grid-template-columns:repeat(5,1.2fr) repeat(4,1fr);gap:10px') && src.includes('const H={n:ach.length,gfields:0,gvol:0') && src.includes('b.gvol+=Number(r.gvol)||0') },
  { id: 'R-25', name: '意见2 版本信息隐藏',
    doc: '版本串统一升级 build-2.14.0（源码 6 处，r34），#buildTag 由 CSS display:none 隐藏（DOM 保留供溯源，界面不可见）（G41-2）',
    test: () => (src.match(/build-2\.14\.0/g) || []).length === 6 && !src.includes('build-2.7.0') && !src.includes('build-2.8.0') && !src.includes('build-2.10.0') && /\.buildtag\{[^}]*display:none/.test(src) && src.includes('id="buildTag">build-2.14.0') },
  { id: 'R-26', name: '意见3 总览去沉淀文档统计 + 治理后数据量唯一入口',
    doc: '统计格「沉淀文档」去除；r25 进一步删除与 hero 重复的 stat4x 统计格，治理后数据量由 5 hero 唯一承载（G41-3，r25 去重）',
    test: () => ov.includes('<span class="kt">治理后数据量</span>') && ov.includes('data-to="91925000"') && !ov.includes('<span>沉淀文档</span>') && !ov.includes('份规范文档') && !ov.includes('class="stat4x"') && kHero(ov) === 9 },
  { id: 'R-27', name: '意见4 解释性文字全部去除',
    doc: '删除 qnote（治理质量底部解释行）、全部 ksub（KPI 卡小字）、ringnote（健康环说明）、svchero .d（累计政务服务调用），总览与管理页均不残留（G41-4）',
    test: () => ['class="qnote"', 'class="ringnote"', 'class="ksub"', '<span class="d">'].every(k => !src.includes(k)) && ['class="qnote"', 'class="ringnote"', 'class="ksub"', '<span class="d">'].every(k => !ov.includes(k)) && !mg2.includes('<span class="d">') },
  { id: 'R-28', name: '意见5 三项达标铺满区域（r28 意见3 废止该区块）',
    doc: '历史规则（G41-5 qfill 均布铺满）随 r28 意见3「R3 移除治理质量·三项达标」废止：qfill/qbar 不再渲染，.qfill/.qbar/.qtrk CSS 保留为死代码（G41-5 · G45-3）',
    test: () => !ov.includes('class="qfill"') && !ov.includes('class="qbar"') && !ov.includes('class="qhi"') && src.includes('.qfill{flex:1;display:flex;flex-direction:column;justify-content:space-evenly') },
  { id: 'R-29', name: '意见6 服务成效三块完整展示（r25 环化去重）',
    doc: '删除 ringnote / svchero 大数（与 hero 政务服务调用重复），健康环放大 88→110px 并以「调用正常率」为环心，左列 stat3x 三块完整不裁切（G41-6，r25 优化）',
    test: () => ov.includes('class="stat3x"') && ov.includes('class="ringx"') && ov.includes('调用正常率') && !ov.includes('class="svchero"') && src.includes('.ringx{position:relative;width:110px;height:110px') && src.includes('.ringx .rc b{font-size:24px') },
  { id: 'R-30', name: '意见7 展示不全的数据列表全局自动轮播',
    doc: 'startAutoRoll 机制：40ms/1px 滚动 .apiscroll/.tblscroll/.apiwrap，到底停留 1.6s 回顶，mouseenter/mouseleave 悬停暂停；分页区（.pager）不轮播（R-17 不变）；表头 sticky 常驻、apiwrap 标题在滚动区外（G41-7）',
    test: () => src.includes('function startAutoRoll()') && src.includes('function stopAutoRoll()') && src.includes("$$('.apiscroll,.tblscroll,.apiwrap')") && src.includes('el.dataset.pause') && src.includes('el.dataset.dwell') && src.includes('addEventListener(\'mouseenter\'') && src.includes("addEventListener('mouseleave'") && src.includes('startAutoRoll();') && !src.includes('startCarousel') && src.includes('.apiscroll th,.tblscroll th,.apiwrap th{position:sticky') && src.includes('<div class="apiscroll"><table class="dtable2"><thead><tr><th>接口名称</th>') && src.includes('.tblwrap.apiwrap .apiscroll{flex:1;min-height:0}') },
  { id: 'R-31', name: '意见8 治理成果子页去沉淀文档统计 + 体现治理后数据量',
    doc: '数据治理成果页 mgtop / stat4x / 明细表「文档」列 / 详情抽屉「沉淀文档数」全部改为「治理后数据量 / 治理数据量」（gvol 口径）（G41-8）',
    test: () => mg1.includes('<span>治理后数据量</span>') && mg1.includes('91,925,000') && mg1.includes('治理数据量') && !mg1.includes('<span>沉淀文档</span>') && !mg1.includes('<span>文档</span>') && src.includes("<span class=\"mi\"><b>${fmtN(sumOf(rows,'gvol'))}</b><span>治理后数据量</span></span>") && src.includes('<div><span>治理数据量</span><b>${fmtN(r.gvol)}</b></div>') },
  { id: 'R-32', name: '意见9 说明文字放到标题后面',
    doc: '总览与场景服务页「完整接口调用明细」的 API 说明、服务类型分布的「场景类型」说明均改为 h4 内 .ht > .hint 同行展示，删除标题下方独立小字行；r25 六库贡献排名标题 hint（产出结果表）沿用同一结构（G41-9 共 4 处；r26 增至 7 处；r28 三项达标标题移除后为 6 处：总览谱系/成果类型分布/六库贡献排名等并入同构）',
    test: () => ov.includes('<span class="ht">接口调用明细<span class="hint">') && mg2.includes('<span class="ht">接口调用明细<span class="hint">') && mg2.includes('<span class="ht">服务类型分布<span class="hint">场景类型：') && (src.match(/<span class="ht">/g) || []).length === 6 && src.includes('.pv h4 .ht,.tblwrap h4 .ht{') && src.includes('.tblwrap h4 .ht .hint') && !ov.includes('flex:none;margin-bottom:6px') && !mg2.includes('margin-bottom:6px">API 接口') && !mg2.includes('<div class="scrow">') },
  { id: 'R-33', name: '意见10 系统名称居中展示',
    doc: '顶栏品牌块（logo + 系统名称 + 英文名）绝对居中于 1920 顶栏，主导航空容器隐藏，meta（时钟 / 巡播 / 全屏）仍靠右（G41-10）',
    test: () => src.includes('.topbar .brand{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:0}') && src.includes('.topbar .mainnav{display:none}') && ov.includes('江西省基础库 · 专题库数据资源驾驶舱') },

  /* ===== G42 用户裁决 B 的界面优化意见验收（R-34–R-36） ===== */
  { id: 'R-34', name: '减少颜色数量、统一色彩体系',
    doc: '全站归并为「蓝阶 + 橙阶 + 绿/红语义 + 中性灰」4 色相：blue4 平缓化 #1E9FFF→#74A8FF、删除紫 #722ED1 / 青 #13C2C2 变量与标签重映射（成果/服务/场景类型），明细表所属库彩色标签改纯文本 + 库色点（.libcell），六库卡去除与名称重复的 lib 标签（G42-1）',
    test: () => !src.includes('#722ED1') && !src.includes('#13C2C2') && !src.includes('--purple:') && !src.includes('--teal:') && src.includes('--blue4:#74A8FF') && src.includes("'标准规范':'#5A8CFF'") && src.includes("'沉淀文档':'#86909C'") && src.includes("'分析研判':'#FA8C16'") && src.includes('.libcell{') && src.includes('function libCell(') && !src.includes("${tg('lib',l.name)}${tg('libtype',l.type)}") },
  { id: 'R-35', name: '强化关键指标层级与可读性',
    doc: '驾驶舱式仪表盘：核心 hero 数字放大 26→28px（深蓝 --bdeep）、次要 mini 数字缩小 21→17px；健康环放大 88→110px 并以「调用正常率」为环心，标题 hint 承载产出结果表（G42-2）',
    test: () => src.includes('.kcard.hero b{font-size:28px') && src.includes('.kcard.mini b{font-size:17px') && src.includes('.ringx{position:relative;width:110px;height:110px') && ov.includes('调用正常率') && src.includes('六库治理贡献排名<span class="hint">产出结果表 ${H.tables} 张 · 分库治理明细</span>') },
  { id: 'R-36', name: '梳理合并重复模块、简化布局',
    doc: '删除与 hero 重复的总览 stat4x、与 KPI 重复的 qhi 亮点卡、与 hero 重复的 svchero 大数、与 mgtop 重复的管理页 stat4x/stat3x/svchero；三项达标改 .qfill 均布铺满；四渲染面所属库列统一为 .libcell 纯文本+色点（G42-3）',
    test: () => !ov.includes('class="stat4x"') && !ov.includes('class="qhi"') && !ov.includes('class="svchero"') && !bodyOf(mg1).includes('class="stat4x"') && !bodyOf(mg2).includes('class="stat3x"') && !bodyOf(mg2).includes('class="svchero"') && src.includes('.qfill{flex:1;display:flex;flex-direction:column;justify-content:space-evenly') && ov.includes('class="libcell"') && [mg0, mg1, mg2].every(d => bodyOf(d).includes('class="libcell"')) },

  /* ===== G43 用户裁决 B 的八条意见验收（R-37–R-42） ===== */
  { id: 'R-37', name: '意见1 R2 KPI 11 卡外框统一（仅数字层级差异化）',
    doc: 'r27 反向回补：11 卡统一 hero——渐变底 linear-gradient(160deg,#F2F8FF 0%,#FFFFFF 62%) + border-top:3px solid var(--bblue) 全量应用；.kcard.mini b{font-size:17px} 历史规则保留但 DOM 不再渲染 mini（G44-1）',
    test: () => src.includes('.kcard.hero,.kcard.mini{display:flex;flex-direction:column;justify-content:center;padding:8px 12px}') && src.includes('background:linear-gradient(160deg,#F2F8FF 0%,#FFFFFF 62%);border-top:3px solid var(--bblue)') && src.includes('.kcard.mini b{font-size:17px;line-height:1.2;color:var(--bdeep)') && src.includes('.kcard.hero b{font-size:28px') && kHero(ov) === 9 },
  { id: 'R-38', name: '意见4 R3-3 新增治理后数据量列（六库合计 87,815,000）',
    doc: '六库治理贡献排名表第 2 列「治理后数据量(条)」（colgroup 21/21/12/14/14/18），六库数值静态 fmtN 渲染，合计 91,925,000 与 R2 hero / mgtop 三处一致（G43-4 · r27 扩数同步）',
    test: () => ov.includes('治理后数据量(条)') && ov.includes('<colgroup>') && ov.includes('73,300,000') && ov.includes('8,700,000') && ov.includes('5,350,000') && ov.includes('3,700,000') && ov.includes('800,000') && src.includes('H.gvol+=Number(r.gvol)||0') && src.includes('<td class="num">${fmtN(l.gvol)}</td><td class="num">${l.n}</td>') },
  { id: 'R-39', name: '意见5 行高重划 46/122/310/280/144（总高守恒 950px）',
    doc: 'R3 386→310 / R4 236→280 / R5 112→144，治理:服务 1.64:1→1.11:1；r28 后 .ovgov 两栏 1.74/1.26fr、.ovsvc .72/1.02/1.26fr；.mggrid 950px（G43-5 · r28）',
    test: () => src.includes('grid-template-rows:46px 122px 310px 280px 144px') && src.includes('.ovgov{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)') && src.includes('.ovsvc{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.02fr) minmax(0,1.26fr)') && src.includes('.mggrid{height:950px') },
  { id: 'R-40', name: '意见7 管理页 subnav 撤销 + Tab 胶囊悬浮顶栏（main 上移 48px）',
    doc: '.subnav 整行 display:none!important；r27 改：#mgTabs 绝对定位于顶栏居中并扩为四项菜单（新增 data-mt=home 数据总览返回首页）、#stage[data-page=manage] 时品牌块条件左置（总览页仍居中 R-33）、返回按钮 #backBtn 移除；r28 按用户裁决将胶囊样式改按钮式 Tab（1px 边框 8px 圆角，不用下划线，三连击弹窗 #topMenu 保持不变）；main top=var(--top)、height=calc(1080px - var(--top))；总览隐藏断言保留（G43-7 · G44-4 · G45-4）',
    test: () => src.includes('.subnav{display:none!important}') && src.includes('.sub-right{display:none!important}') && src.includes('#mgTabs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)') && src.includes('#stage[data-page="manage"] .topbar .brand{left:26px;transform:translateY(-50%)') && src.includes('data-mt="home"') && (src.match(/id="backBtn"/g) || []).length === 0 && src.includes('main{position:absolute;left:0;top:var(--top);width:100%;height:calc(1080px - var(--top))') && src.includes('#stage[data-page="overview"] .subnav{display:none}') && (src.match(/id="mgTabs"/g) || []).length === 1 },
  { id: 'R-41', name: '意见2 总览谱系删「沉淀文档」投影（r34 管理页分析项同步剔除）',
    doc: '总览 R3-1 改 achCoreTypes：4 类图例按核心分母重算占比，标题「四类成果构成」；r34 管理页成果类型分布同样改 achCoreTypes 4 类、筛选 chip 剔除「沉淀文档」、分布 hint 改写不再提及沉淀文档；沉淀文档 7 条记录与 TAG_DEFS 枚举保留（台账可查、数据口径不变）（G43-2 · r34）',
    test: () => (ov.match(/data-atype=/g) || []).length === 4 && ov.includes('四类成果构成') && (ov.match(/data-atype="沉淀文档"/g) || []).length === 0 && !ov.includes('沉淀文档另计') && !bodyOf(mg1).includes('含沉淀文档') && bodyOf(mg1).includes('治理执行类成果') && src.includes('function achCoreTypes()') && src.includes("const types=achCoreTypes(),rank=achRank()") && src.includes("'沉淀文档':'#86909C'") },
  { id: 'R-42', name: '意见6+8 接口调用明细更名 + 明细表空态行',
    doc: '总览与管理页两处「完整接口调用明细」→「接口调用明细」（hint 点明发布/调用状态与调用次数）；renderAccRows/AchRows/SvcRows/全量查询弹窗接入 emptyRow 空态（G43-6/8）；空态列数随明细列数调整（r34：接入 11 / 全量查询 13）',
    test: () => ov.includes('<span class="ht">接口调用明细<span class="hint">API 接口 · 全量') && mg2.includes('<span class="ht">接口调用明细<span class="hint">API 接口 · 全量') && ov.includes('发布/调用状态与调用次数逐条可查') && mg2.includes('发布/调用状态与调用次数逐条可查') && src.includes('function emptyRow(') && src.includes("||emptyRow(11)") && src.includes("||emptyRow(13)") && !ov.includes('完整接口调用明细') && !mg2.includes('完整接口调用明细') },

  /* ===== G44 五条意见验收（R-43–R-46，r28 断言已同步 G45 语义） ===== */
  { id: 'R-43', name: '意见1/3 R2 9 卡统一 hero（渐变+3px 蓝顶边+单位行；r28 移除存储/供数）',
    doc: 'renderOvKpis 同构 hero 数组（const cards，krow 数字+单位行，data-dec 透传），全量应用 linear-gradient(160deg,#F2F8FF 0%,#FFFFFF 62%) 与 border-top:3px solid var(--bblue)；r28 意见3 后 9 卡（移除 存储总量/供数单位，单位 条/项/个/次）（G44-1 · G45-3）',
    test: () => kHero(ov) === 9 && kMini(ov) === 0 && ov.includes('<span class="ku">条</span>') && ov.includes('<span class="ku">项</span>') && !ov.includes('<span class="ku">GB</span>') && !ov.includes('<span class="ku">家</span>') && src.includes('.kcard.hero,.kcard.mini{position:relative;background:linear-gradient(160deg,#F2F8FF 0%,#FFFFFF 62%);border-top:3px solid var(--bblue)') && src.includes('const cards=[') },
  { id: 'R-44', name: '意见2 R4 前两列互换与 R3 整体宽度对齐（r28）+ gap 10px + 成效横排',
    doc: 'r28 意见2（G45-2）：R4 前两列互换 .72fr(服务成效)/1.02fr(六库服务贡献)，两列合计 1.74fr 与 R3 前两列整体宽度对齐（放弃逐格对齐）；R4-1 .svcrow 横排保持；hbar lbl 100px / val 138px；接口名称列 max-width:300px（G44-2 · G45-2）',
    test: () => src.includes('.ovsvc{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.02fr) minmax(0,1.26fr);gap:10px;min-height:0}') && src.includes('.ovgov{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)') && src.includes('#ovSvc .svcrow{flex:1;display:flex;align-items:center;gap:20px;min-height:0}') && ov.includes('class="svcrow"') && src.includes('.ovsvc .hbar .lbl{width:100px}') && src.includes('.ovsvc .hbar .val{width:138px}') },
  { id: 'R-45', name: '意见1 R5 六库卡 A1 主副分层（G45-1）',
    doc: 'r28 方案 A1：主指标 接入数据量（.mmain 大数字 19px + 占全区比）+ 副指标 3 项（接入目录数/治理后数据量/场景服务项，.msub3 三列小字）+ .lhshare 目录贡献 + libbar 占比条；文字元素 24→9；清单态口径归档、双口径不调平不变（G44-3 · G45-1）',
    test: () => !ov.includes('应建') && !ov.includes('已录') && (ov.match(/class="lcard"/g) || []).length === 6 && (ov.match(/class="mmain"/g) || []).length === 6 && (ov.match(/class="msub3"/g) || []).length === 6 && ov.includes('占全区 ') && ov.includes('class="lhshare"') && ov.includes('接入目录数') && ov.includes('治理后数据量') && ov.includes('场景服务项') && src.includes('const share=(a.n/Math.max(1,A.n)*100).toFixed(1)') && src.includes('a.recs/Math.max(1,A.recs)*100') && !src.includes("应建 ${l.should}") },
  { id: 'R-46', name: '意见4+5 管理页顶栏菜单化 + 搜索增强 + 筛选值域修复',
    doc: '仅管理页：品牌块左置（#stage[data-page=manage] 条件覆盖）+ #mgTabs 居中四项菜单（数据总览 data-mt=home 返回首页 + 三模块）+ #backBtn 移除（HTML/JS 三处引用全清）；筛选修复 libMatch 双向兼容库 key/中文名（三处 flt 接入）；搜索框 .search.msearch 250px 胶囊放大镜聚焦光晕 type=search 原生清除 + 三处重置筛选按钮 + unitSummary emptyRow(5)/接口明细 emptyRow(9) 空态；r28 #mgTabs 改按钮式 Tab 见 R-51（G44-4/5 · G45-4）',
    test: () => src.includes('function libMatch(rlib,f)') && (src.match(/libMatch\(r\.lib,f\.lib\)/g) || []).length === 3 && src.includes('.search.msearch{width:250px;height:30px') && (src.match(/type="search" class="search msearch"/g) || []).length === 3 && (src.match(/class="backbtn mreset"/g) || []).length === 3 && src.includes("if(b.dataset.mt==='home'){setPage('page-overview');}") && src.includes('function bindReset(fkey)') && src.includes('||emptyRow(8)') && src.includes('||emptyRow(9)') && src.includes('全量 ${AGG.acc.n} 条 · 当前筛选 ${rows.length} 条') },
  /* ===== G45 用户裁决 B 的 5 条意见验收（R-47–R-51） ===== */
  { id: 'R-47', name: '意见1 R1 KPI 9 卡满铺 + 删接入情况分析面板（G46-1）',
    doc: 'r29 按 G46-1 删除 r28 新增的「接入情况分析」面板（accpanel），.ovkpi 去 330px 面板列、9 卡满铺不留空位；A.share/A.open/A.upd 聚合保留（管理页明细标签在用）；9 卡构成不变（G45-3 · G46-1）',
    test: () => kHero(ov) === 9 && !ov.includes('accpanel') && !ov.includes('接入情况分析') && !src.includes('repeat(4,1fr) 330px') && src.includes('repeat(5,1.2fr) repeat(4,1fr);gap:10px') && !src.includes("row('共享属性',A.share,'share')") && !src.includes('#ovKpis .accpanel') && !ov.includes('<span class="kt">存储总量</span>') && !ov.includes('<span class="kt">供数单位</span>') },
  { id: 'R-48', name: '意见3 R3 删三项达标改两栏',
    doc: 'R3 删「治理质量 · 三项达标」中栏（qfill 不再渲染），改 谱系 1.74fr ｜ 六库治理贡献排名 1.26fr 两栏，上下分界线与 R4 前两列合计一致（G45-3）',
    test: () => !ov.includes('治理质量 · 三项达标') && !ov.includes('class="qfill"') && src.includes('.ovgov{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)') && ov.includes('四类成果构成') && ov.includes('六库治理贡献排名') && src.includes('const types=achCoreTypes(),rank=achRank();') },
  { id: 'R-49', name: '意见2 R4 前两列互换（整体宽度对齐）',
    doc: 'R4 前两列 .72fr(服务成效)/1.02fr(六库服务贡献)，合计 1.74fr 与 R3 前两列整体对齐，不再逐格对齐（G45-2）',
    test: () => src.includes('minmax(0,.72fr) minmax(0,1.02fr) minmax(0,1.26fr)') && src.includes('.ovgov{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)') && ov.includes('服务成效 · 数据用起来') && ov.includes('六库服务贡献') },
  { id: 'R-50', name: '意见1 R5 主副分层渲染面（补充 R-45 的 DOM 计数）',
    doc: '六张库卡每卡恰 1 个主指标块与 3 列副指标块，主数字 19px、占全区比蓝字；接口调用次数从库卡移除（管理页与接口明细仍可查）（G45-1）',
    test: () => (ov.match(/class="msub3">/g) || []).length === 6 && ov.includes('<span class="v">') && !ov.includes('<span class="t">接口调用次数</span>') && ov.includes('目录贡献') },
  { id: 'R-51', name: '意见4 mgTabs 按钮式 Tab（不用下划线）',
    doc: '#mgTabs 两处 CSS 块由胶囊（border:0/transparent/999px）改按钮式：1px 边框 + 8px 圆角 + 选中蓝底白字，对齐三连击弹窗 #topMenu 按钮样式；三连击弹窗内容不变（G45-4）',
    test: () => (src.match(/#mgTabs button\{border:1px solid var\(--bline\);background:#F6F9FE;border-radius:8px;padding:6px 16px/g) || []).length === 2 && !src.includes('border-radius:999px;padding:6px') && src.includes('#mgTabs button.on{background:var(--bblue);border-color:var(--bblue);color:#fff;font-weight:600}') && src.includes("topMenu.innerHTML='<button id=\"tmOv\" class=\"cur\">数据总览</button><button id=\"tmMg\">数据管理</button>'") },
  { id: 'R-52', name: 'r30–r33 最终结构：R2 治理两面板 + R4 按库四要素（边界重划去重复）',
    doc: 'r32 判定 R2「六库目录分布」与下方六库身份卡重复后删除，R2 收敛为「治理成果 · 四类成果构成」｜「六库治理贡献排名」两面板（.ovgov 1fr/1.5fr）；按库呈现职责统一归 R4 六库身份卡，四要素 = 目录类型 / 接入数据量 / 接入目录数 / 场景服务项，副指标删去与排名表分库列重复的「治理后数据量」改 2 项；r33 按 G47 批注删除「沉淀文档另计」hint（G47 批注 + r30–r32 演进收口）',
    test: () => src.includes('.ovgov{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)') && !src.includes('#ovGov .acc2{') && !src.includes('const catLibs=LIBS.map(') && !ov.includes('接入数据目录分布') && !ov.includes('沉淀文档另计') && ov.includes('治理成果 · 四类成果构成') && ov.includes('六库治理贡献排名') && (ov.match(/class="lcard"/g) || []).length === 6 && (ov.match(/class="msub3">/g) || []).length === 6 && ov.includes('接入目录数') && ov.includes('场景服务项') && ov.includes('占全区') && src.includes("['接入目录数',a.n+' 个']") && src.includes("['场景服务项',s.n+' 项']") && !src.includes("['治理后数据量',fmtN(h.gvol)") },
  { id: 'R-53', name: 'r34 展示字段调整（G48 用户指令）：接入增三列 / 供数单位 8 列 / 治理与服务列删减',
    doc: '数据接入明细/全量查询/抽屉移除 记录编号/共享属性/开放性、新增 更新时间点/数据时间范围/最后更新时间（MOCK_ACC 补 tpoint/trange/lastd ×24，缺失显「—」不推算）；供数单位汇总 5→8 列（+覆盖库数/已更新目录/记录数占比，现有明细字段派生、runAgg 零改动）；治理成果明细删 记录编号/质检通过率（11→9）、场景服务明细删 记录编号（10→9）、接口明细删 服务编码（9→8）、metaBlock 删记录编号；导入模板 v2.2 三 sheet 18/17/20 字段（r34）',
    test: () => src.includes('更新时间点</th><th>数据时间范围</th><th>最后更新时间</th>') && (src.match(/tpoint:/g) || []).length === 24 && (src.match(/trange:/g) || []).length === 24 && (src.match(/lastd:/g) || []).length === 24 && src.includes('覆盖库数</th>') && mg0.includes('记录数占比') && src.includes('||emptyRow(8)') && !src.includes('<th>记录编号</th>') && !src.includes('<th>质检通过率</th>') && !src.includes('<th>服务编码</th>') && !src.includes('<span>记录编号</span>') && !src.includes("'共享属性':'share'") && !src.includes("'结果表名称':'tblname'") && bodyOf(mg1).includes('治理执行类成果') && tplOk && tplMsg.includes('TEMPLATE-OK') },
];


/* ---- 执行 ---- */
let fails = 0;
console.log('=== verify-rules.js · build-2.14.0（PRD v2.2.0 · N4 r34 · 展示字段与模板调整轮）===');
console.log('渲染面：总览 ov / 管理页 mg0 接入 / mg1 成果 / mg2 服务（' + path.basename(CHROME) + '）');
console.log('模板断言：' + tplMsg);
for (const r of RULES) {
  let ok = false, err = '';
  try { ok = r.test(); } catch (e) { err = e.message; }
  if (ok) console.log('  [PASS] ' + r.id + ' ' + r.name);
  else { fails++; console.log('  [FAIL] ' + r.id + ' ' + r.name + (err ? '（' + err + '）' : '') + '\n         ↳ ' + r.doc); }
}
console.log('----');
console.log(fails === 0 ? 'ALL ' + RULES.length + ' RULES PASS ✓' : fails + '/' + RULES.length + ' RULES FAILED ✗');
process.exit(fails === 0 ? 0 : 1);
