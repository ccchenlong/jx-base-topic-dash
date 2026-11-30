#!/usr/bin/env node
/**
 * verify-rules.js —— N4 r22 原型口径规则校验（build-2.5.0 · PRD v2.2.0 重构版）
 * 用法：node verify-rules.js [index.html 路径]
 * 流程：无头 Chrome/Edge 渲染 → 四个渲染面（总览 / 管理页 接入·成果·服务三模块，?page=manage&mt=n）
 *       → R-01–R-17 断言（渲染 DOM 管界面展示 / 源码管数据常量与机制）+ 模板 v2.1 结构断言（verify_tpl.py）
 * 规则来源：03-prd.md v2.2.0 第二部分业务规则 R-01–R-17（编号段 F-201–F-232）
 * r22 全量重写：需求彻底重构（G37 五点意见）——历史 R-01–R-13（build-2.4.x 通用版/四工作表/门户页口径）整体作废；
 *   本版断言对象：统一标签体系（F-201/R-16）、四级呈现（总览→六库→全量明细→抽屉）、完整接口明细（R-04 废止子集口径）、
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

const RULES = [
  { id: 'R-01', name: '双口径并列不调平',
    doc: '平台汇总（聚合态）与台账口径（应建·已录）并列展示、不强行调平（PRD v2.2.0 / R-01）',
    test: () => ov.includes('应建') && ov.includes('已录') && ov.includes('双口径') && ov.includes('不参与调平') },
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
    test: () => ov.includes('<span>治理成果（项）</span>') && mg1.includes('全量 21 条') && mg2.includes('全量 15 条') && mg0.includes('全量 16 条') },
  { id: 'R-06', name: '规划场景不展示',
    doc: '规划中场景不展示，仅展示已登记场景服务（PRD v2.2.0 / R-06）',
    test: () => !ov.includes('规划中场景') && !mg2.includes('规划中场景') && mg2.includes('未发布') },
  { id: 'R-07', name: '登记与执行分开呈现',
    doc: '治理规则类登记指标与成果类执行指标分区独立呈现，不混算（PRD v2.2.0 / R-07）',
    test: () => ov.includes('治理成果（项）') && ov.includes('治理字段（个）') && ov.includes('修复问题（个）') },
  { id: 'R-08', name: '供数单位去重计数',
    doc: '供数单位按责任主体去重计数，且与明细单位一一对应（PRD v2.2.0 / R-08）',
    test: () => ov.includes('<b data-to="10" data-dec="0">10</b><span>供数单位（个）</span>') && mg0.includes('供数单位汇总（责任主体去重 · R-08）') && ['省公安厅', '省民政厅', '省市场监管局', '省发改委', '省自然资源厅', '省人社厅', '省税务局', '省法院', '省住建厅', '省卫健委'].every(u => mg0.includes(u)) },
  { id: 'R-09', name: '版本标识 + 拉伸铺满',
    doc: '页面携带唯一版本号且 1920×1080 宽高双向拉伸铺满视口（PRD v2.2.0 / R-09）',
    test: () => src.includes('id="buildTag">build-2.5.0') && (src.match(/build-2\.5\.0/g) || []).length >= 2 && src.includes('scale(${sx},${sy})') },
  { id: 'R-10', name: '导入入口默认隐藏（三连击唤起）',
    doc: '导入入口不在界面常驻展示，默认隐藏，由三连击唤起（PRD v2.2.0 / R-10）',
    test: () => ov.includes('id="impPanel"') && !ov.includes('impPanel" style="display:flex') && !ov.includes('id="topMenu" style="display:flex') && src.includes('#impPanel{position:fixed') },
  { id: 'R-11', name: '导入校验（必填/枚举/数值/查重/更新定位）',
    doc: '导入按字段字典校验必填、枚举、数值；记录编号已登记则更新、未登记则新增（PRD v2.2.0 / R-11）',
    test: () => src.includes('应为数字') && src.includes('应为 ') && src.includes('文件内重复') && src.includes('findIndex(x=>x.id===r.id)') && src.includes('按填报值<b>更新</b>') },
  { id: 'R-12', name: '模拟数据自洽（汇总=分项之和）',
    doc: '任何汇总数等于明细聚合；沉淀文档汇总 7 由 7 条「沉淀文档」成果记录支撑（PRD v2.2.0 / R-12 · C-09）',
    test: () => ov.includes('沉淀文档<span class="n">7</span>') && ov.includes('<b data-to="16" data-dec="0">16</b><span>接入目录（个）</span>') && ov.includes('<b data-to="21" data-dec="0">21</b><span>治理成果（项）</span>') && ov.includes('<b data-to="15" data-dec="0">15</b><span>场景服务（个）</span>') && ov.includes('目录 2 条 / 成果 1 条 / 服务 1 条作废留痕') },
  { id: 'R-13', name: '双口径数据轨',
    doc: '平台汇总一律由明细聚合生成（C-09），聚合口径在口径披露条明示（PRD v2.2.0 / R-13）',
    test: () => ov.includes('平台汇总 = 明细聚合生成') && ov.includes('台账口径') && ov.includes('统计周期') },
  { id: 'R-14', name: '三连击分页面',
    doc: '总览空白区三连击唤出分页面菜单，管理页三连击唤出导入面板（PRD v2.2.0 / R-14）',
    test: () => src.includes("topMenu.id='topMenu'") && src.includes("impPanel.id='impPanel'") && src.includes('_hideClicks>=3') && src.includes('已开启分页面菜单') && src.includes('已开启导入面板') },
  { id: 'R-15', name: '字段字典与聚合口径（结果数据版 v2.1）',
    doc: '导入按三 sheet 字段字典映射（数据接入 22 / 治理成果 19 / 场景服务 21），平台汇总由聚合引擎生成（PRD v2.2.0 / R-15 · F-223）',
    test: () => src.includes("'存储总量(GB)':'gb'") && src.includes("'成果类型':'atype'") && src.includes("'服务接口名称':'name'") && src.includes("'所属库':'lib'") && tplOk && tplMsg.includes('TEMPLATE-OK') },
  { id: 'R-16', name: '统一标签体系（10 类标签族）',
    doc: '10 类标签族全站唯一样式（.tagx），标签即筛选器（PRD v2.2.0 / R-16 · F-201）',
    test: () => (src.match(/label:'[^']+',\s*map:/g) || []).length === 10 && src.includes('.tagx{') && ov.includes('class="tagx"') && mg0.includes('class="chip on"') },
  { id: 'R-17', name: '全量明细展示 + 分页不轮播',
    doc: '明细不截断，分页（20/页）+ 标签筛选 + 搜索承载；分页区不轮播（PRD v2.2.0 / R-17）',
    test: () => src.includes('const PAGE_SIZE=20') && mg0.includes('全量 16 条 · 第 1 / 1 页') && !src.includes('startCarousel') && src.includes('pagerHTML') },
];

/* ---- 执行 ---- */
let fails = 0;
console.log('=== verify-rules.js · build-2.5.0（PRD v2.2.0 · N4 r22）===');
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
