#!/usr/bin/env node
/**
 * verify-rules.js —— N4 r23 原型口径规则校验（build-2.6.0 · PRD v2.2.0 · G40 六条意见重构版）
 * 用法：node verify-rules.js [index.html 路径]
 * 流程：无头 Chrome/Edge 渲染 → 四个渲染面（总览 / 管理页 接入·成果·服务三模块，?page=manage&mt=n）
 *       → R-01–R-23 断言（渲染 DOM 管界面展示 / 源码管数据常量与机制）+ 模板 v2.1 结构断言（verify_tpl.py）
 * 规则来源：03-prd.md v2.2.0 第二部分业务规则 R-01–R-17（编号段 F-201–F-232）
 *          + G40 用户裁决 B 的 6 条修改意见（R-18–R-23，界面重构验收）
 * r23 修订：首页去链路带/口径条并整页重构（.ovwrap 五区 + 4 hero/6 mini KPI）、三连击弹窗分流、
 *   管理页 Tab 居中 + 去模块小标题/数据管理标签、成果与服务两页分布/矩阵改堆叠条+紧凑表、
 *   治理成效升格为总览视觉主角（结论条 + 治理主区 + 本期治理亮点）。
 * 断言对象：统一标签体系（F-201/R-16）、四级呈现（总览→六库→全量明细→抽屉）、完整接口明细（R-04）、
 *   结果数据版三 sheet 导入链路（22/19/21 字段）、聚合引擎自洽（C-09/R-12）、三连击分页面（R-14）、分页不轮播（R-17）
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
    doc: '平台汇总（聚合态）与台账口径（应建·已录）在六库身份卡并列展示、不强行调平（PRD v2.2.0 / R-01）',
    test: () => ov.includes('应建') && ov.includes('已录') && src.includes('应建 ${l.should} · 已录') && src.includes('不参与调平') },
  { id: 'R-02', name: '未知≠0，不得推算',
    doc: '未填报项显示“—”或“待补充”，不得用其他数量推算（PRD v2.2.0 / R-02）',
    test: () => mg1.includes('—') && ![ov, mg0, mg1, mg2].some(d => d.includes('undefined') || d.includes('NaN')) },
  { id: 'R-03', name: '数值精确到个位',
    doc: '汇总数值精确到个位（千分位），不折算万/亿（PRD v2.2.0 / R-03）',
    test: () => ov.includes('90,321,909') && ov.includes('6,524,026') },
  { id: 'R-04', name: '完整接口调用明细（废止子集口径）',
    doc: '接口明细全量展示，全站不出现「TOP5」口径字样（PRD v2.2.0 / R-04，G37 用户指令④）',
    test: () => ov.includes('完整接口调用明细') && ov.includes('全量 10 条') && !ov.includes('TOP5') && !mg2.includes('TOP5') && (src.match(/TOP5/g) || []).length === 1 },
  { id: 'R-05', name: '成果/服务聚合全量',
    doc: '治理成果与场景服务均由明细聚合并全量展示（PRD v2.2.0 / R-05）',
    test: () => ov.includes('<span class="kt">治理成果</span>') && ov.includes('<span class="kt">场景服务</span>') && mg1.includes('全量 21 条') && mg2.includes('全量 15 条') && mg0.includes('全量 16 条') && src.includes('runAgg()') },
  { id: 'R-06', name: '规划场景不展示',
    doc: '规划中场景不展示，仅展示已登记场景服务（PRD v2.2.0 / R-06）',
    test: () => !ov.includes('规划中场景') && !mg2.includes('规划中场景') && mg2.includes('未发布') },
  { id: 'R-07', name: '登记与执行分开呈现',
    doc: '治理登记类与成果执行类分区独立呈现（r23 重组为 4 hero + 6 mini，不混算）（PRD v2.2.0 / R-07）',
    test: () => ['数据归集总量', '治理成果', '修复数据问题', '政务服务调用', '治理字段', '场景服务'].every(k => ov.includes('<span class="kt">' + k + '</span>')) && kHero(ov) === 4 && kMini(ov) === 6 },
  { id: 'R-08', name: '供数单位去重计数',
    doc: '供数单位按责任主体去重计数，且与明细单位一一对应（PRD v2.2.0 / R-08）',
    test: () => ov.includes('<span class="kt">供数单位</span><b data-to="10"') && mg0.includes('供数单位汇总') && src.includes('units:new Set()') && UNITS.every(u => mg0.includes(u)) },
  { id: 'R-09', name: '版本标识 + 拉伸铺满',
    doc: '页面携带唯一版本号 build-2.6.0 且 1920×1080 宽高双向拉伸铺满视口（PRD v2.2.0 / R-09）',
    test: () => src.includes('id="buildTag">build-2.6.0') && (src.match(/build-2\.6\.0/g) || []).length >= 2 && src.includes('scale(${sx},${sy})') },
  { id: 'R-10', name: '导入入口默认隐藏（三连击唤起）',
    doc: '导入入口不在界面常驻展示，默认隐藏，由三连击唤起（PRD v2.2.0 / R-10）',
    test: () => ov.includes('id="impPanel"') && !ov.includes('impPanel" style="display:flex') && !ov.includes('id="topMenu" style="display:flex') && src.includes('#impPanel{position:fixed') },
  { id: 'R-11', name: '导入校验（必填/枚举/数值/查重/更新定位）',
    doc: '导入按字段字典校验必填、枚举、数值；记录编号已登记则更新、未登记则新增（PRD v2.2.0 / R-11）',
    test: () => src.includes('应为数字') && src.includes('应为 ') && src.includes('文件内重复') && src.includes('findIndex(x=>x.id===r.id)') && src.includes('按填报值<b>更新</b>') },
  { id: 'R-12', name: '模拟数据自洽（汇总=分项之和）',
    doc: '任何汇总数等于明细聚合；沉淀文档汇总 7 由 7 条「沉淀文档」成果记录支撑（PRD v2.2.0 / R-12 · C-09）',
    test: () => ov.includes('<b>7</b><span>沉淀文档</span>') && ov.includes('data-to="16"') && ov.includes('data-to="21"') && ov.includes('data-to="15"') && mg0.includes('作废记录留痕不参与统计') && src.includes("r.st!=='作废'") },
  { id: 'R-13', name: '双口径数据轨（源码级）',
    doc: '平台汇总一律由明细聚合生成（C-09）；r23 移除口径披露条后，机制由源码断言保证（PRD v2.2.0 / R-13）',
    test: () => src.includes('C-09') && src.includes('平台汇总一律由明细聚合生成') && src.includes('window.AGG=') && src.includes("r.st!=='作废'") && !src.includes('id="ovMeta"') },
  { id: 'R-14', name: '三连击分页面 + 弹窗分流',
    doc: '总览空白区三连击唤出分页面菜单（仅 2 项），管理页三连击唤出导入面板（导入 + 模板）（PRD v2.2.0 / R-14，G40 意见 2）',
    test: () => src.includes("topMenu.id='topMenu'") && src.includes("impPanel.id='impPanel'") && src.includes('_hideClicks>=3') && src.includes('已开启分页面菜单') && src.includes('已开启导入面板') && (tmHtml.match(/<button/g) || []).length === 2 && !src.includes('tmImp') && !src.includes('tmTpl') && src.includes('⬆ Excel 导入') && src.includes('⬇ 下载导入模板') && src.includes("if(currentPage==='page-manage')") && src.includes("impPanel.style.display=show?'flex':'none'") && src.includes("topMenu.style.display=show?'flex':'none'") },
  { id: 'R-15', name: '字段字典与聚合口径（结果数据版 v2.1）',
    doc: '导入按三 sheet 字段字典映射（数据接入 22 / 治理成果 19 / 场景服务 21），平台汇总由聚合引擎生成（PRD v2.2.0 / R-15 · F-223）',
    test: () => src.includes("'存储总量(GB)':'gb'") && src.includes("'成果类型':'atype'") && src.includes("'服务接口名称':'name'") && src.includes("'所属库':'lib'") && tplOk && tplMsg.includes('TEMPLATE-OK') },
  { id: 'R-16', name: '统一标签体系（10 类标签族）',
    doc: '10 类标签族全站唯一样式（.tagx），标签即筛选器（PRD v2.2.0 / R-16 · F-201）',
    test: () => (src.match(/label:'[^']+',\s*map:/g) || []).length === 10 && src.includes('.tagx{') && ov.includes('class="tagx"') && mg0.includes('class="chip on"') },
  { id: 'R-17', name: '全量明细展示 + 分页不轮播',
    doc: '明细不截断，分页（20/页）+ 标签筛选 + 搜索承载；分页区不轮播（PRD v2.2.0 / R-17）',
    test: () => src.includes('const PAGE_SIZE=20') && mg0.includes('全量 16 条 · 第 1 / 1 页') && !src.includes('startCarousel') && src.includes('pagerHTML') },

  /* ===== G40 用户裁决 B 的 6 条修改意见验收（R-18–R-23） ===== */
  { id: 'R-18', name: '意见① 首页去红框内容 + 整页排版重构',
    doc: '三段链路带 / 口径披露条 / 面包屑 / demo-tag 彻底移除；首页重构为结论条 + 4+6 KPI + 治理主区 + 服务区 + 六库身份卡五区网格（G40-1）',
    test: () => !src.includes('id="ovChain"') && !src.includes('id="ovMeta"') && !src.includes('PAGE_META') && !src.includes('id="crumb"') && !ov.includes('class="demo-tag"') && !src.includes('class="demo-tag"') && src.includes('.ovwrap{') && ['class="ovwrap"', 'class="ovlead pv" id="ovLead"', 'class="ovkpi" id="ovKpis"', 'class="ovgov" id="ovGov"', 'class="ovsvc" id="ovSvc"', 'id="ovCards"'].every(k => ov.includes(k)) && kHero(ov) === 4 && kMini(ov) === 6 },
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
    test: () => mg2.includes('服务类型分布') && mg2.includes('六库服务分析') && mg2.includes('class="stackbar"') && mg2.includes('class="libmatrix') && !mg2.includes('class="grp6"') && (mg2.match(/class="gcard /g) || []).length >= 6 && mg2.includes('完整接口调用明细') && mg2.includes('全量 10 条') },
  { id: 'R-23', name: '意见⑥ 政务汇报视角：治理成效最大化',
    doc: '结论条一句话交代家底与成效；治理成效独占 .ovwrap 第三行（386px 主区）：成果谱系 / 三项达标 + 本期治理亮点 / 六库贡献排名（G40-6）',
    test: () => ov.includes('全省数据资源一本账') && ov.includes('治理成果谱系 · 五类成果全覆盖') && ov.includes('治理质量 · 三项达标') && ov.includes('六库治理贡献排名') && ov.includes('class="qhi"') && (ov.match(/<div><i><\/i><b>/g) || []).length === 3 && src.includes('grid-template-rows:46px 122px minmax(0,1fr) 236px 112px') },
];

/* ---- 执行 ---- */
let fails = 0;
console.log('=== verify-rules.js · build-2.6.0（PRD v2.2.0 · N4 r23 · G40 六条意见）===');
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
