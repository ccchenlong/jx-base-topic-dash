#!/usr/bin/env node
/**
 * verify-rules.js —— 原型口径规则校验（build-2.17.0 · PRD v2.2.0 · N4 r37 治理指标对齐轮）
 * 用法：node verify-rules.js [index.html 路径]
 * 流程：无头 Chrome/Edge 渲染 → 四个渲染面（总览 / 管理页 接入·成果·服务三模块，?page=manage&mt=n）
 *       → R-01–R-75 断言（35 条历史断言按 r35 终态改写 + R-54–R-62 新增；r36 再改写 24 条 + R-63–R-68 新增；r37 再改写 17 条 + R-69–R-75 新增；渲染 DOM 管界面展示 / 源码管数据常量与机制）+ 模板 v2.1 结构断言（verify_tpl.py）
 * 规则来源：03-prd.md v2.2.0 第二部分业务规则 R-01–R-17（编号段 F-201–F-232）
 *          + G40 裁决 B 的 6 条修改意见（R-18–R-23）+ G41 裁决 B 的 10 条修改意见（R-24–R-33）
 *          + G42 界面优化意见（R-34–R-36）+ G43 八条意见（R-37–R-42）+ G44 五条意见（R-43–R-46）
 *          + G45 五条意见（R-47–R-51：R1 9卡+接入分析 / R3 两栏 / R4 互换 / R5 主副分层 / mgTabs 按钮式）
 *          + G46 两条意见（R-47 改写删接入分析面板 + R-52 R3 左栏补 目录分布/数据量分布）
 *          + G47 批注 + r30–r32 结构调整（R-52 改写为最终两面板 + 六库卡按库四要素验收；
 *            R-23/35/38/39/41/44/48/49 同步到 .ovgov 1fr/1.5fr 与去重后的 R4 结构）
 *          + r34 用户指令（R-53 新增：接入增三列 / 供数单位 8 列 / 治理与服务列删减 / 模板 v2.2 18-17-20；
 *            R-09/11/15/25/30/41/42/46 断言同步）
 *          + G50 用户指令 r35（客户反馈重构：R2 五卡 / 删 R3 R4 / R5 六库分项 / 三模块按库重构 / 全站分页；
 *            R-01/04/05/07/09/12/17/18/21/22/23/24/25/26/29/30/31/32/35/36/37/38/39/41/42/43/44/45/46/47/48/49/50/52/53 共 35 条
 *            历史断言改写为 r35 终态，新增 R-54–R-62 共 9 条 r35 专项断言）
 *          + G50 用户指令 r35（客户反馈重构：R2 五卡 / 删 R3 R4 / R5 六库分项 / 三模块按库重构 / 全站分页；
 *            R-01/04/05/07/09/12/17/18/21/22/23/24/25/26/29/30/31/32/35/36/37/38/39/41/42/43/44/45/46/47/48/49/50/52/53 共 35 条
 *            历史断言改写为 r35 终态，新增 R-54–R-62 共 9 条 r35 专项断言）
 *          + G50 用户指令 r36（四页优化：总览充实+删牵头 / 接入指标切换联动 / 成果台账更名+字段重梳 / 服务删发布状态+指标切换+场景应用；
 *            24 条历史断言改写为 r36 终态，新增 R-63–R-68 共 6 条 r36 专项断言）
 *          + G50 用户指令 r37（治理指标对齐 · 方案 B 质量+预警体系：MOCK_QUAL 五维质量 / SPEC 六库专项特色 30 项 / SVC_DU 调用部门 演示态数据集
 *            + 工单五态闭环 + TAG_DEFS.tst；17 条历史断言改写为 r37 终态，新增 R-69–R-75 共 7 条 r37 专项断言）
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
/* r37 断言素材：MOCK_QUAL 块抽取与口径自洽（dirty 合计 3,710 = H.fixes 问题数据量；stdR 六库落标率） */
const qblk = (src.match(/const MOCK_QUAL=\[[\s\S]*?\n\];/) || [''])[0];
const qDirty = (qblk.match(/dirty:(\d+)/g) || []).reduce((t, s) => t + (+s.slice(6)), 0);
const qStdR = (qblk.match(/stdR:[\d.]+/g) || []).length;

const RULES = [
  { id: 'R-01', name: '双口径并列不调平',
    doc: '六库身份卡呈现台账态分库实绩：主指标 接入数据量（大数字+占全区比）+ 副指标 3 项（接入目录数/治理后数据量/场景服务项）+ 目录贡献条（r28 A1 主副分层）；清单态「应建 134 条」口径归档不再并列展示，双口径不做加减调平、不互相推算（PRD v2.2.0 / R-01 · r27 方案 A 重写 · r28 A1）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => (ov.match(/class="lcard"/g)||[]).length===6 && (ov.match(/class="mx7"/g)||[]).length===6 && ov.includes('供数单位') && ov.includes('接入数据量') && ov.includes('治理后数据量') && ov.includes('接入目录') && ov.includes('场景服务') && ov.includes('占全区 ') && src.includes('AGG.acc.byLib') && src.includes('不参与调平') },
  { id: 'R-02', name: '未知≠0，不得推算',
    doc: '未填报项显示“—”或“待补充”，不得用其他数量推算（PRD v2.2.0 / R-02）',
    test: () => mg1.includes('—') && ![ov, mg0, mg1, mg2].some(d => d.includes('undefined') || d.includes('NaN')) },
  { id: 'R-03', name: '数值精确到个位',
    doc: '汇总数值精确到个位（千分位），不折算万/亿（PRD v2.2.0 / R-03）',
    test: () => ov.includes('98,927,536') && ov.includes('6,766,960') },
  { id: 'R-04', name: '接口调用明细（废止子集口径 · r26 更名）',
    doc: '接口明细全量展示，全站不出现「TOP5」口径字样（PRD v2.2.0 / R-04，G37 用户指令④）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => !ov.includes('接口调用明细') && !ov.includes('TOP5') && !mg2.includes('TOP5') && (src.match(/TOP5/g)||[]).length===1 && mg2.includes('服务名称') && src.includes('openSvcDrawer') },
  { id: 'R-05', name: '成果/服务聚合全量（r37 KPI 8 卡）',
    doc: '治理成果与场景服务均由明细聚合并全量展示（PRD v2.2.0 / R-05）〔r35 收口：改写为 r35 终态〕〔r37 收口：R2 KPI 5→8 卡（+质量综合得分/标准落标覆盖率/数据更新及时率/敏感字段识别），「接入字段」移交接入页大盘指标切换承载〕',
    test: () => (ov.match(/<span class="kt">/g)||[]).length===8 && ['接入数据量','治理后数据量','政务服务调用','供数单位数','质量综合得分','标准落标覆盖率','数据更新及时率','敏感字段识别'].every(k=>ov.includes('<span class="kt">'+k+'</span>')) && mg1.includes('全量 25 条') && mg2.includes('全量 19 条') && mg0.includes('全量 22 条') && src.includes('runAgg()') },
  { id: 'R-06', name: '规划场景不展示',
    doc: '规划中场景不展示，仅展示已登记场景服务（PRD v2.2.0 / R-06）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('规划中场景') && !mg2.includes('规划中场景') && !mg2.includes('发布状态') && mg2.includes('场景应用') },
  { id: 'R-07', name: '登记与执行分开呈现',
    doc: '治理登记类与成果执行类分区独立呈现，不混算（PRD v2.2.0 / R-07）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：R2 8 hero 统一承载；治理登记（规则/台账/闭环率）与成果执行（工单闭环漏斗五态）在成果页分区〕',
    test: () => kHero(ov)===8 && kMini(ov)===0 && mg1.includes('数据问题整改台账') && mg1.includes('数据治理规则') && mg1.includes('工单闭环率') && mg1.includes('工单闭环漏斗') && (mg2.match(/class="libsec/g)||[]).length===6 },
  { id: 'R-08', name: '供数单位去重计数',
    doc: '供数单位按责任主体去重计数，且与明细单位一一对应（PRD v2.2.0 / R-08）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('<span class="kt">供数单位</span>') && ov.includes('<span class="kt">供数单位数</span>') && src.includes('units:new Set()') && mg0.includes('供数单位（家）') },
  { id: 'R-09', name: '版本标识隐藏 + 拉伸铺满',
    doc: '页面携带唯一版本号（界面隐藏，G41 意见2）且 1920×1080 宽高双向拉伸铺满视口（PRD v2.2.0 / R-09）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：版本串升级 build-2.17.0 六处一致，无 2.16.0/2.15.0 残留〕',
    test: () => src.includes('id="buildTag">build-2.17.0') && (src.match(/build-2\.17\.0/g)||[]).length===6 && /\.buildtag\{[^}]*display:none/.test(src) && !src.includes('build-2.16.0') && !src.includes('build-2.15.0') },
  { id: 'R-10', name: '导入入口默认隐藏（三连击唤起）',
    doc: '导入入口不在界面常驻展示，默认隐藏，由三连击唤起（PRD v2.2.0 / R-10）',
    test: () => ov.includes('id="impPanel"') && !ov.includes('impPanel" style="display:flex') && !ov.includes('id="topMenu" style="display:flex') && src.includes('#impPanel{position:fixed') },
  { id: 'R-11', name: '导入校验（必填/枚举/数值/查重/更新定位）',
    doc: '导入按字段字典校验必填、枚举、数值；v2.2 记录编号移出模板——同名同库记录按填报值更新、新名称新增，编号由系统按 SJ-/ZL-/CJ- 前缀自动生成（PRD v2.2.0 / R-11 · r34）',
    test: () => src.includes('应为数字') && src.includes('应为 ') && src.includes('文件内重复') && src.includes('x.name===item.name&&x.lib===item.lib') && src.includes("PFX={'数据接入':'SJ','治理成果':'ZL','场景服务':'CJ'}") && src.includes('按填报值<b>更新</b>') },
  { id: 'R-12', name: '模拟数据自洽（汇总=分项之和，含治理后数据量）',
    doc: '任何汇总数等于明细聚合；r24 治理后数据量由 MOCK_ACH gvol 字段聚合（r27 扩充后 26 条，合计 91,925,000），作废记录不参与统计（PRD v2.2.0 / R-12 · C-09）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => ov.includes('<span class="kt">治理后数据量</span>') && ov.includes('data-to="91925000"') && src.includes('H.gvol+=Number(r.gvol)||0') && (src.match(/,gvol:\d+,time:'/g)||[]).length===26 && src.includes("r.st!=='作废'") && src.includes('const H={n:ach.length,gfields:0,gvol:0') && mg0.includes('作废') },
  { id: 'R-13', name: '双口径数据轨（源码级）',
    doc: '平台汇总一律由明细聚合生成（C-09）；r23 移除口径披露条后，机制由源码断言保证（PRD v2.2.0 / R-13）',
    test: () => src.includes('C-09') && src.includes('平台汇总一律由明细聚合生成') && src.includes('window.AGG=') && src.includes("r.st!=='作废'") && !src.includes('id="ovMeta"') },
  { id: 'R-14', name: '三连击分页面 + 弹窗分流',
    doc: '总览空白区三连击唤出分页面菜单（仅 2 项），管理页三连击唤出导入面板（导入 + 模板）（PRD v2.2.0 / R-14，G40 意见 2）',
    test: () => src.includes("topMenu.id='topMenu'") && src.includes("impPanel.id='impPanel'") && src.includes('_hideClicks>=3') && src.includes('已开启分页面菜单') && src.includes('已开启导入面板') && (tmHtml.match(/<button/g) || []).length === 2 && !src.includes('tmImp') && !src.includes('tmTpl') && src.includes('⬆ Excel 导入') && src.includes('⬇ 下载导入模板') && src.includes("if(currentPage==='page-manage')") && src.includes("impPanel.style.display=show?'flex':'none'") && src.includes("topMenu.style.display=show?'flex':'none'") },
  { id: 'R-15', name: '字段字典与聚合口径（结果数据版 v2.2）',
    doc: '导入按三 sheet 字段字典映射（数据接入 18 / 治理成果 17 / 场景服务 20，r34 移除字段不残留），治理数据量(条)→gvol 天然对齐；平台汇总由聚合引擎生成（PRD v2.2.0 / R-15 · F-223 · r34）',
    test: () => src.includes("'存储总量(GB)':'gb'") && src.includes("'成果类型':'atype'") && src.includes("'治理数据量(条)':'gvol'") && src.includes("'服务接口名称':'name'") && src.includes("'所属库':'lib'") && tplOk && tplMsg.includes('TEMPLATE-OK') },
  { id: 'R-16', name: '统一标签体系（11 类标签族）',
    doc: '标签族全站唯一样式（.tagx），标签即筛选器（PRD v2.2.0 / R-16 · F-201）〔r37 收口：新增 tst 工单状态标签族（待分派/整改中/复核/已销项/逾期 五态五色），10→11 类〕',
    test: () => (src.match(/label:'[^']+',\s*map:/g) || []).length === 11 && src.includes('.tagx{') && ov.includes('class="tagx"') && mg1.includes('class="tagx"') && src.includes("tst:    {label:'工单状态'") },
  { id: 'R-17', name: '全量明细展示 + 分页不轮播',
    doc: '明细不截断，分页（20/页）+ 标签筛选 + 搜索承载；分页区不轮播，轮播仅作用于滚动内容区（PRD v2.2.0 / R-17，G41 意见7）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => src.includes('const PAGE_SIZE=20') && src.includes('const UNIT_PAGE_SIZE=6') && src.includes('const LP_SIZE=5') && src.includes('ACC_DETAIL_SIZE=12') && src.includes('SVC_LP_SIZE=3') && src.includes('function pagerLib') && src.includes('function bindPagerLib') && !src.includes('startAutoRoll();') },

  /* ===== G40 用户裁决 B 的 6 条修改意见验收（R-18–R-23） ===== */
  { id: 'R-18', name: '意见① 首页去红框内容 + 整页排版重构',
    doc: '三段链路带 / 口径披露条 / 面包屑 / demo-tag 彻底移除；首页重构为 结论条 + KPI + 占比分析·雷达 + 近期更新·告警 + 六库身份卡（G40-1）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：KPI 8 hero；占比区右并质量五维雷达、近期更新区右并异常告警〕',
    test: () => !src.includes('id="ovChain"') && !src.includes('id="ovMeta"') && !src.includes('PAGE_META') && !src.includes('id="crumb"') && !ov.includes('class="demo-tag"') && src.includes('.ovwrap{') && ['class="ovwrap"','class="ovlead pv" id="ovLead"','class="ovkpi" id="ovKpis"','id="ovCards"'].every(k=>ov.includes(k)) && !ov.includes('class="ovgov"') && !ov.includes('class="ovsvc"') && kHero(ov)===8 && kMini(ov)===0 },
  { id: 'R-19', name: '意见② 三连击弹窗分流',
    doc: '总览三连击弹窗仅「数据总览 / 数据管理」两项；导入与下载模板入口仅由管理页三连击弹窗唤起（G40-2）',
    test: () => (tmHtml.match(/<button/g) || []).length === 2 && tmHtml.includes('数据总览') && tmHtml.includes('数据管理') && !tmHtml.includes('导入') && !tmHtml.includes('模板') && !src.includes('tmImp') && !src.includes('tmTpl') && src.includes('⬆ Excel 导入') && src.includes('⬇ 下载导入模板') },
  { id: 'R-20', name: '意见③ 数据接入页去标签/小标题 + Tab 居中',
    doc: '管理页三模块去掉「数据管理」标签与模块小标题（h3），Tab 胶囊绝对居中于 subnav；总览隐藏 subnav 并把 48px 还给内容（G40-3）',
    test: () => src.includes('#mgTabs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)') && src.includes('_stage.dataset.page=') && src.includes('#stage[data-page="overview"] .subnav{display:none}') && [mg0, mg1, mg2].every(d => !d.includes('<h3') && !bodyOf(d).includes('数据管理')) },
  { id: 'R-21', name: '意见④ 治理成果页分布/矩阵重构',
    doc: '成果类型分布改堆叠条 + 图例行 + 工作量格（消除留白）；成果矩阵改 6 行紧凑表格（消除拥挤）；面板 4:6 分栏（G40-4）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => mg1.includes('class="gvarch"') && mg1.includes('class="gkpi"') && mg1.includes('数据治理规则') && mg1.includes('数据问题整改台账') && mg1.includes('治理后标准目录') && mg1.includes('问题数据量') && !mg1.includes('问题工单闭环台账') },
  { id: 'R-22', name: '意见⑤ 场景服务页分布/矩阵重构',
    doc: '服务类型分布改堆叠条 + 图例行 + 效能格（消除留白）；服务分析矩阵改紧凑表格（消除拥挤）；完整接口调用明细仍保留（G40-5）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => mg2.includes('id="svcBox"') && mg2.includes('class="accsix"') && (mg2.match(/class="libsec/g)||[]).length===6 && (mg2.match(/class="sceneline"/g)||[]).length===6 && mg2.includes('场景应用') && !mg2.includes('发布状态') },
  { id: 'R-23', name: '意见⑥ 政务汇报视角：治理成效最大化',
    doc: '结论条一句话交代家底与成效，治理成效独占主区（G40-6）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：「治理成果类型构成」更名「治理成果类型分布」并右并质量五维雷达；近期更新区右并异常告警（预警规则联动）〕',
    test: () => ov.includes('全省数据资源一本账') && ov.includes('数据更新状态分布') && ov.includes('治理成果类型分布') && ov.includes('服务类型构成') && ov.includes('近期更新目录') && ov.includes('质量五维雷达') && ov.includes('异常告警') && !ov.includes('class="ovgov"') && !ov.includes('class="ovsvc"') },

  /* ===== G41 用户裁决 B 的 10 条修改意见验收（R-24–R-33） ===== */
  { id: 'R-24', name: '意见1 接入数据量与治理后数据量并列展示',
    doc: 'KPI hero 并列 接入数据量/治理后数据量（G41-1 · r28 · r29）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：.ovkpi 网格 repeat(5,1.2fr)→repeat(8,1fr)，8 卡满铺〕',
    test: () => kHero(ov)===8 && kMini(ov)===0 && ov.includes('<span class="kt">接入数据量</span>') && ov.includes('<span class="kt">治理后数据量</span>') && ov.includes('data-to="91925000"') && src.includes('.ovkpi{display:grid;grid-template-columns:repeat(8,1fr);gap:10px;min-height:0}') && src.includes('const H={n:ach.length,gfields:0,gvol:0') && src.includes('H.gvol+=Number(r.gvol)||0') },
  { id: 'R-25', name: '意见2 版本信息隐藏',
    doc: '#buildTag 由 CSS display:none 隐藏（DOM 保留供溯源，界面不可见）（G41-2）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：build-2.17.0 六处一致，无 2.16.0/2.15.0/2.14.0 残留〕',
    test: () => (src.match(/build-2\.17\.0/g)||[]).length===6 && !src.includes('build-2.16.0') && !src.includes('build-2.15.0') && !src.includes('build-2.14.0') && /\.buildtag\{[^}]*display:none/.test(src) && src.includes('id="buildTag">build-2.17.0') },
  { id: 'R-26', name: '意见3 总览去沉淀文档统计 + 治理后数据量唯一入口',
    doc: '统计格「沉淀文档」去除，治理后数据量由 KPI hero 唯一承载（G41-3，r25 去重）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：kHero 5→8〕',
    test: () => ov.includes('<span class="kt">治理后数据量</span>') && ov.includes('data-to="91925000"') && !ov.includes('<span>沉淀文档</span>') && !ov.includes('份规范文档') && !ov.includes('class="stat4x"') && kHero(ov)===8 },
  { id: 'R-27', name: '意见4 解释性文字全部去除',
    doc: '删除 qnote（治理质量底部解释行）、全部 ksub（KPI 卡小字）、ringnote（健康环说明）、svchero .d（累计政务服务调用），总览与管理页均不残留（G41-4）',
    test: () => ['class="qnote"', 'class="ringnote"', 'class="ksub"', '<span class="d">'].every(k => !src.includes(k)) && ['class="qnote"', 'class="ringnote"', 'class="ksub"', '<span class="d">'].every(k => !ov.includes(k)) && !mg2.includes('<span class="d">') },
  { id: 'R-28', name: '意见5 三项达标铺满区域（r28 意见3 废止该区块）',
    doc: '历史规则（G41-5 qfill 均布铺满）随 r28 意见3「R3 移除治理质量·三项达标」废止：qfill/qbar 不再渲染，.qfill/.qbar/.qtrk CSS 保留为死代码（G41-5 · G45-3）',
    test: () => !ov.includes('class="qfill"') && !ov.includes('class="qbar"') && !ov.includes('class="qhi"') && src.includes('.qfill{flex:1;display:flex;flex-direction:column;justify-content:space-evenly') },
  { id: 'R-29', name: '意见6 服务成效三块完整展示（r25 环化去重）',
    doc: '删除 ringnote / svchero 大数（与 hero 政务服务调用重复），健康环放大 88→110px 并以「调用正常率」为环心，左列 stat3x 三块完整不裁切（G41-6，r25 优化）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('class="stat3x"') && !ov.includes('class="ringx"') && !ov.includes('class="svchero"') && mg2.includes('累计调用（次）') && mg2.includes('调用正常率（%）') && (mg2.match(/class="dbar"/g)||[]).length>=6 },
  { id: 'R-30', name: '意见7 展示不全的数据列表全局自动轮播',
    doc: 'startAutoRoll 机制：40ms/1px 滚动 .apiscroll/.tblscroll/.apiwrap，到底停留 1.6s 回顶，mouseenter/mouseleave 悬停暂停；分页区（.pager）不轮播（R-17 不变）；表头 sticky 常驻、apiwrap 标题在滚动区外（G41-7）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !src.includes('function startAutoRoll()') && !src.includes('function stopAutoRoll()') && !src.includes('startAutoRoll();') && src.includes('function pagerLib') && src.includes('function bindPagerLib') && src.includes('ACC_DETAIL_SIZE=12') },
  { id: 'R-31', name: '意见8 治理成果子页去沉淀文档统计 + 体现治理后数据量',
    doc: '数据治理成果页 mgtop / stat4x / 明细表「文档」列 / 详情抽屉「沉淀文档数」全部改为「治理后数据量 / 治理数据量」（gvol 口径）（G41-8）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => mg1.includes('治理后数据量') && mg1.includes('治理数据量') && mg1.includes('工单闭环率') && mg1.includes('数据治理规则') && mg1.includes('标准字段数') && !mg1.includes('<span>沉淀文档</span>') && src.includes("sumOf(rows,'gvol')") && src.includes("<span class=\"mi\"><b>${fmtN(sumOf(rows,'gvol'))}</b><span>治理后数据量</span></span>") },
  { id: 'R-32', name: '意见9 说明文字放到标题后面',
    doc: '总览与场景服务页「完整接口调用明细」的 API 说明、服务类型分布的「场景类型」说明均改为 h4 内 .ht > .hint 同行展示，删除标题下方独立小字行；r25 六库贡献排名标题 hint（产出结果表）沿用同一结构（G41-9 共 4 处；r26 增至 7 处；r28 三项达标标题移除后为 6 处：总览谱系/成果类型分布/六库贡献排名等并入同构）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => (src.match(/<span class="ht">/g)||[]).length>=4 && src.includes('.pv h4 .ht,.tblwrap h4 .ht{') && src.includes('.tblwrap h4 .ht .hint') && mg0.includes('联动明细<span class="hint">') },
  { id: 'R-33', name: '意见10 系统名称居中展示',
    doc: '顶栏品牌块（logo + 系统名称 + 英文名）绝对居中于 1920 顶栏，主导航空容器隐藏，meta（时钟 / 巡播 / 全屏）仍靠右（G41-10）',
    test: () => src.includes('.topbar .brand{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:0}') && src.includes('.topbar .mainnav{display:none}') && ov.includes('江西省基础库 · 专题库数据资源驾驶舱') },

  /* ===== G42 用户裁决 B 的界面优化意见验收（R-34–R-36） ===== */
  { id: 'R-34', name: '减少颜色数量、统一色彩体系',
    doc: '全站归并为「蓝阶 + 橙阶 + 绿/红语义 + 中性灰」4 色相：blue4 平缓化 #1E9FFF→#74A8FF、删除紫 #722ED1 / 青 #13C2C2 变量与标签重映射（成果/服务/场景类型），明细表所属库彩色标签改纯文本 + 库色点（.libcell），六库卡去除与名称重复的 lib 标签（G42-1）',
    test: () => !src.includes('#722ED1') && !src.includes('#13C2C2') && !src.includes('--purple:') && !src.includes('--teal:') && src.includes('--blue4:#74A8FF') && src.includes("'标准规范':'#5A8CFF'") && src.includes("'沉淀文档':'#86909C'") && src.includes("'分析研判':'#FA8C16'") && src.includes('.libcell{') && src.includes('function libCell(') && !src.includes("${tg('lib',l.name)}${tg('libtype',l.type)}") },
  { id: 'R-35', name: '强化关键指标层级与可读性',
    doc: '驾驶舱式仪表盘：核心 hero 数字 28px（深蓝 --bdeep）、库卡副指标 13px（G42-2）〔r35 收口：改写为 r35 终态〕〔r37 收口：kHero 5→8，六库卡 48 副指标格不变〕',
    test: () => src.includes('.kcard.hero b{font-size:28px') && src.includes('.kcard.mini b{font-size:17px') && src.includes('.lcard .mx7') && src.includes('.lcard .mx7 .mz .v{font-size:13px') && kHero(ov)===8 && (ov.match(/class="mz"/g)||[]).length===48 },
  { id: 'R-36', name: '梳理合并重复模块、简化布局',
    doc: '删除与 hero 重复的总览 stat4x、与 KPI 重复的 qhi 亮点卡、与 hero 重复的 svchero 大数、与 mgtop 重复的管理页 stat4x/stat3x/svchero；三项达标改 .qfill 均布铺满；四渲染面所属库列统一为 .libcell 纯文本+色点（G42-3）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('class="stat4x"') && !ov.includes('class="qhi"') && !ov.includes('class="svchero"') && !ov.includes('class="ovgov"') && !ov.includes('class="ovsvc"') && ov.includes('id="ovDist"') && ov.includes('id="ovNear"') },

  /* ===== G43 用户裁决 B 的八条意见验收（R-37–R-42） ===== */
  { id: 'R-37', name: '意见1 R2 KPI 卡外框统一（仅数字层级差异化）',
    doc: 'KPI 统一 hero——渐变底 + border-top:3px solid var(--bblue) 全量应用；.kcard.mini b 历史规则保留但 DOM 不再渲染 mini（G44-1）〔r35 收口：改写为 r35 终态〕〔r37 收口：8 卡统一 hero；质量综合得分固定绿色顶边、落标率<80 黄色顶边（三色预警状态色）〕',
    test: () => kHero(ov)===8 && kMini(ov)===0 && src.includes('.kcard.hero,.kcard.mini{display:flex;flex-direction:column;justify-content:center;padding:8px 12px}') && src.includes('background:linear-gradient(160deg,#F2F8FF 0%,#FFFFFF 62%);border-top:3px solid var(--bblue)') && src.includes('.kcard.hero b{font-size:28px') && src.includes("[qs,'质量综合得分','分',1,'border-top-color:#52C41A']") },
  { id: 'R-38', name: '意见4 R3-3 新增治理后数据量列（六库合计 87,815,000）',
    doc: '六库治理贡献排名表第 2 列「治理后数据量(条)」（colgroup 21/21/12/14/14/18），六库数值静态 fmtN 渲染，合计 91,925,000 与 R2 hero / mgtop 三处一致（G43-4 · r27 扩数同步）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => !ov.includes('治理后数据量(条)') && !ov.includes('六库治理贡献排名') && (ov.match(/class="mx7"/g)||[]).length===6 && ov.includes('治理后标准目录') && src.includes("if(r.upd==='已更新')b.updn++") && src.includes('function libGovRate') },
  { id: 'R-39', name: '意见5 行高重划（总高守恒 950px）',
    doc: 'R2/R3/R4/R5 行高守恒 950px（G43-5 · r28）〔r35/r36 收口：改写为当轮终态〕〔r37 收口：成果页 mgtop 44→96px 承载工单闭环漏斗，grid-template-rows 44px 40px→96px 40px〕',
    test: () => src.includes('grid-template-rows:46px 100px 196px 280px minmax(0,1fr)') && src.includes('grid-template-rows:96px 44px 208px minmax(0,1fr)') && src.includes('grid-template-rows:96px 40px minmax(0,1fr) 236px 196px') },
  { id: 'R-40', name: '意见7 管理页 subnav 撤销 + Tab 胶囊悬浮顶栏（main 上移 48px）',
    doc: '.subnav 整行 display:none!important；r27 改：#mgTabs 绝对定位于顶栏居中并扩为四项菜单（新增 data-mt=home 数据总览返回首页）、#stage[data-page=manage] 时品牌块条件左置（总览页仍居中 R-33）、返回按钮 #backBtn 移除；r28 按用户裁决将胶囊样式改按钮式 Tab（1px 边框 8px 圆角，不用下划线，三连击弹窗 #topMenu 保持不变）；main top=var(--top)、height=calc(1080px - var(--top))；总览隐藏断言保留（G43-7 · G44-4 · G45-4）',
    test: () => src.includes('.subnav{display:none!important}') && src.includes('.sub-right{display:none!important}') && src.includes('#mgTabs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)') && src.includes('#stage[data-page="manage"] .topbar .brand{left:26px;transform:translateY(-50%)') && src.includes('data-mt="home"') && (src.match(/id="backBtn"/g) || []).length === 0 && src.includes('main{position:absolute;left:0;top:var(--top);width:100%;height:calc(1080px - var(--top))') && src.includes('#stage[data-page="overview"] .subnav{display:none}') && (src.match(/id="mgTabs"/g) || []).length === 1 },
  { id: 'R-41', name: '意见2 总览谱系删「沉淀文档」投影（r34 管理页分析项同步剔除）',
    doc: '总览 R3-1 改 achCoreTypes：4 类图例按核心分母重算占比，标题「四类成果构成」；r34 管理页成果类型分布同样改 achCoreTypes 4 类、筛选 chip 剔除「沉淀文档」、分布 hint 改写不再提及沉淀文档；沉淀文档 7 条记录与 TAG_DEFS 枚举保留（台账可查、数据口径不变）（G43-2 · r34）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => !ov.includes('data-atype=') && !ov.includes('四类成果构成') && (src.match(/atype:'沉淀文档'/g)||[]).length===7 && src.includes("'沉淀文档':'#86909C'") && mg1.includes('库特性') && src.includes('function achCoreTypes()') },
  { id: 'R-42', name: '意见6+8 接口调用明细更名 + 明细表空态行',
    doc: '总览与管理页两处「完整接口调用明细」→「接口调用明细」（hint 点明发布/调用状态与调用次数）；renderAccRows/AchRows/SvcRows/全量查询弹窗接入 emptyRow 空态（G43-6/8）；空态列数随明细列数调整（r34：接入 11 / 全量查询 13）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => src.includes('function emptyRow(') && src.includes('||emptyRow(5)') && src.includes('||emptyRow(6)') && src.includes('||emptyRow(8)') && src.includes('||emptyRow(9)') && !ov.includes('完整接口调用明细') },

  /* ===== G44 五条意见验收（R-43–R-46，r28 断言已同步 G45 语义） ===== */
  { id: 'R-43', name: '意见1/3 R2 KPI 统一 hero（渐变+3px 蓝顶边+单位行）',
    doc: 'renderOvKpis 同构 hero 数组（const cards，krow 数字+单位行，data-dec 透传）（G44-1 · G45-3）〔r35 收口：改写为 r35 终态〕〔r37 收口：8 卡单位 条/次/家/分/%，无 GB；分数/比率卡 data-dec=1 一位小数〕',
    test: () => kHero(ov)===8 && kMini(ov)===0 && ov.includes('<span class="ku">条</span>') && ov.includes('<span class="ku">家</span>') && ov.includes('<span class="ku">分</span>') && ov.includes('<span class="ku">%</span>') && !ov.includes('<span class="ku">GB</span>') && src.includes('const cards=[') && ov.includes('供数单位数') },
  { id: 'R-44', name: '意见2 R4 前两列互换与 R3 整体宽度对齐（r28）+ gap 10px + 成效横排',
    doc: 'r28 意见2（G45-2）：R4 前两列互换 .72fr(服务成效)/1.02fr(六库服务贡献)，两列合计 1.74fr 与 R3 前两列整体宽度对齐（放弃逐格对齐）；R4-1 .svcrow 横排保持；hbar lbl 100px / val 138px；接口名称列 max-width:300px（G44-2 · G45-2）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('class="ovsvc"') && !ov.includes('class="svcrow"') && (mg2.match(/class="libsec/g)||[]).length===6 && src.includes('grid-template-rows:46px 100px 196px 280px minmax(0,1fr)') },
  { id: 'R-45', name: '意见1 R5 六库卡 A1 主副分层（G45-1）',
    doc: 'r28 方案 A1：主指标 接入数据量（.mmain 大数字 19px + 占全区比）+ 副指标 3 项（接入目录数/治理后数据量/场景服务项，.msub3 三列小字）+ .lhshare 目录贡献 + libbar 占比条；文字元素 24→9；清单态口径归档、双口径不调平不变（G44-3 · G45-1）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => !ov.includes('应建') && !ov.includes('已录') && (ov.match(/class="lcard"/g)||[]).length===6 && (ov.match(/class="mx7"/g)||[]).length===6 && (ov.match(/class="mz"/g)||[]).length===48 && ['供数单位','接入数据量','治理后数据量','接入目录','治理后标准目录','治理字段','场景服务'].every(k=>ov.includes('>'+k+'<')) && ov.includes('占全区 ') && src.includes('const mz=(t,v,u,g,sub)=>') && !src.includes("应建 ${l.should}") },
  { id: 'R-46', name: '意见4+5 管理页顶栏菜单化 + 搜索增强 + 筛选值域修复',
    doc: '仅管理页：品牌块左置（#stage[data-page=manage] 条件覆盖）+ #mgTabs 居中四项菜单（数据总览 data-mt=home 返回首页 + 三模块）+ #backBtn 移除（HTML/JS 三处引用全清）；筛选修复 libMatch 双向兼容库 key/中文名（三处 flt 接入）；搜索框 .search.msearch 250px 胶囊放大镜聚焦光晕 type=search 原生清除 + 三处重置筛选按钮 + unitSummary emptyRow(5)/接口明细 emptyRow(9) 空态；r28 #mgTabs 改按钮式 Tab 见 R-51（G44-4/5 · G45-4）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => src.includes('function libMatch(rlib,f)') && (src.match(/libMatch\(r\.lib,f\.lib\)/g)||[]).length===3 && src.includes('.search.msearch{width:250px;height:30px') && (src.match(/type="search" class="search msearch"/g)||[]).length===2 && (src.match(/class="backbtn mreset"/g)||[]).length===2 && src.includes("if(b.dataset.mt==='home'){setPage('page-overview');}") && src.includes('function bindReset(fkey)') && src.includes('||emptyRow(8)') && src.includes('全量 ${AGG.acc.n} 条 · 当前筛选 ${rows.length} 条') },
  /* ===== G45 用户裁决 B 的 5 条意见验收（R-47–R-51） ===== */
  { id: 'R-47', name: '意见1 R1 KPI 卡满铺 + 删接入情况分析面板（G46-1）',
    doc: 'accpanel 删除，.ovkpi 满铺不留空位；A.share/A.open/A.upd 聚合保留（G45-3 · G46-1）〔r35 收口：改写为 r35 终态〕〔r37 收口：repeat(5,1.2fr)→repeat(8,1fr)〕',
    test: () => kHero(ov)===8 && !ov.includes('accpanel') && !ov.includes('接入情况分析') && src.includes('grid-template-columns:repeat(8,1fr)') && !ov.includes('<span class="kt">存储总量</span>') && ov.includes('<span class="kt">供数单位数</span>') },
  { id: 'R-48', name: '意见3 R3 删三项达标改两栏',
    doc: 'R3 删「治理质量 · 三项达标」中栏（qfill 不再渲染），改 谱系 1.74fr ｜ 六库治理贡献排名 1.26fr 两栏，上下分界线与 R4 前两列合计一致（G45-3）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => !ov.includes('治理质量 · 三项达标') && !ov.includes('class="qfill"') && !ov.includes('class="ovgov"') && !ov.includes('四类成果构成') && !ov.includes('六库治理贡献排名') && mg1.includes('class="gvarch"') },
  { id: 'R-49', name: '意见2 R4 前两列互换（整体宽度对齐）',
    doc: 'R4 前两列 .72fr(服务成效)/1.02fr(六库服务贡献)，合计 1.74fr 与 R3 前两列整体对齐，不再逐格对齐（G45-2）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('class="ovsvc"') && !ov.includes('六库服务贡献') && (mg2.match(/class="sceneline"/g)||[]).length===6 && mg2.includes('专题库场景应用') },
  { id: 'R-50', name: '意见1 R5 主副分层渲染面（补充 R-45 的 DOM 计数）',
    doc: '六张库卡每卡恰 1 个主指标块与 3 列副指标块，主数字 19px、占全区比蓝字；接口调用次数从库卡移除（管理页与接口明细仍可查）（G45-1）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => (ov.match(/class="mx7"/g)||[]).length===6 && (ov.match(/class="mz"/g)||[]).length===48 && (ov.match(/data-goto=/g)||[]).length===54 && ov.includes('订阅用户') && ov.includes('口径=已更新目录') },
  { id: 'R-51', name: '意见4 mgTabs 按钮式 Tab（不用下划线）',
    doc: '#mgTabs 两处 CSS 块由胶囊（border:0/transparent/999px）改按钮式：1px 边框 + 8px 圆角 + 选中蓝底白字，对齐三连击弹窗 #topMenu 按钮样式；三连击弹窗内容不变（G45-4）',
    test: () => (src.match(/#mgTabs button\{border:1px solid var\(--bline\);background:#F6F9FE;border-radius:8px;padding:6px 16px/g) || []).length === 2 && !src.includes('border-radius:999px;padding:6px') && src.includes('#mgTabs button.on{background:var(--bblue);border-color:var(--bblue);color:#fff;font-weight:600}') && src.includes("topMenu.innerHTML='<button id=\"tmOv\" class=\"cur\">数据总览</button><button id=\"tmMg\">数据管理</button>'") },
  { id: 'R-52', name: 'r30–r33 最终结构：R2 治理两面板 + R4 按库四要素（边界重划去重复）',
    doc: 'r32 判定 R2「六库目录分布」与下方六库身份卡重复后删除，R2 收敛为「治理成果 · 四类成果构成」｜「六库治理贡献排名」两面板（.ovgov 1fr/1.5fr）；按库呈现职责统一归 R4 六库身份卡，四要素 = 目录类型 / 接入数据量 / 接入目录数 / 场景服务项，副指标删去与排名表分库列重复的「治理后数据量」改 2 项；r33 按 G47 批注删除「沉淀文档另计」hint（G47 批注 + r30–r32 演进收口）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕',
    test: () => !ov.includes('治理成果 · 四类成果构成') && !ov.includes('六库治理贡献排名') && !ov.includes('接入数据目录分布') && !ov.includes('沉淀文档另计') && (ov.match(/class="lcard"/g)||[]).length===6 && (ov.match(/class="mx7"/g)||[]).length===6 && src.includes("mz('接入目录'") && src.includes("mz('场景服务'") && src.includes("mz('治理后标准目录'") },
  { id: 'R-53', name: 'r34 展示字段调整（G48 用户指令）：接入增三列 / 供数单位 8 列 / 治理与服务列删减',
    doc: '数据接入明细/全量查询/抽屉移除 记录编号/共享属性/开放性、新增 更新时间点/数据时间范围/最后更新时间（MOCK_ACC 补 tpoint/trange/lastd ×24，缺失显「—」不推算）；供数单位汇总 5→8 列（+覆盖库数/已更新目录/记录数占比，现有明细字段派生、runAgg 零改动）；治理成果明细删 记录编号/质检通过率（11→9）、场景服务明细删 记录编号（10→9）、接口明细删 服务编码（9→8）、metaBlock 删记录编号；导入模板 v2.2 三 sheet 18/17/20 字段（r34）〔r35 收口：原结构按客户反馈废止/迁移，本断言已改写为 r35 终态〕〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => src.includes('覆盖库数</th>') && src.includes('记录数占比') && mg0.includes('最后更新时间') && mg1.includes('问题数据量') && !src.includes('<th>记录编号</th>') && !src.includes('<th>质检通过率</th>') && !src.includes('结果表</th>') && !src.includes('<span>发布状态</span>') },
  /* ===== N4 r35 客户反馈重构轮专项断言（R-54–R-62） ===== */
  { id: 'R-54', name: 'r37 R2 KPI 8 卡（质量+预警体系）',
    doc: 'R2 KPI 8 卡：接入数据量 / 治理后数据量 / 政务服务调用 / 供数单位数（A.units.size）/ 质量综合得分（MOCK_QUAL 全区加权 qualAllScore）/ 标准落标覆盖率（stdR 按接入数据量加权）/ 数据更新及时率（已更新占比派生）/ 敏感字段识别（MOCK_QUAL sens 合计）；「接入字段」移交接入页大盘指标切换承载（G50 用户指令 ① · r37 方案 B）',
    test: () => kHero(ov)===8 && ['接入数据量','治理后数据量','政务服务调用','供数单位数','质量综合得分','标准落标覆盖率','数据更新及时率','敏感字段识别'].every(k=>ov.includes('<span class="kt">'+k+'</span>')) && !ov.includes('<span class="kt">接入字段</span>') && src.includes('const qualAllScore=()=>') && src.includes("[A.units.size,'供数单位数','家',0,'']") },
  { id: 'R-55', name: 'r35 总览删 R3 治理区 / R4 服务区',
    doc: '按客户反馈删除 R3 治理成果两面板与 R4 服务成效三面板，HTML 与 renderOvGov/renderOvSvc 一并清除；四类成果构成 / 健康环 / 接口明细等归管理页下钻，总览不重复承载（G50 用户指令 ①）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !ov.includes('class="ovgov"') && !ov.includes('class="ovsvc"') && !src.includes('<div class="ovgov" id="ovGov">') && ov.includes('id="ovDist"') && ov.includes('id="ovNear"') },
  { id: 'R-56', name: 'r35 R5 六库分项分析（7 指标 + 指标分区下钻）',
    doc: 'R5 展开为 3×2 六库分项大卡，每卡 .mx7 双列 8 格（7 指标：供数单位 / 接入数据量 / 治理后数据量 / 接入目录 / 治理后标准目录数【口径=已更新目录】/ 治理字段数 / 场景服务情况 + 订阅用户填充格）；按指标分区 data-goto 下钻 0 接入 / 1 治理 / 2 服务，整卡默认接入页（G50 用户指令 ①）',
    test: () => (ov.match(/class="mx7"/g)||[]).length===6 && (ov.match(/class="mz"/g)||[]).length===48 && (ov.match(/data-goto="0"/g)||[]).length>=6 && (ov.match(/data-goto="1"/g)||[]).length>=6 && (ov.match(/data-goto="2"/g)||[]).length>=6 && src.includes('goManage(z?+z.dataset.goto:0,el.dataset.lib)') && src.includes("mz('治理后标准目录'") && ov.includes('口径=已更新目录') && src.includes('const mz=(t,v,u,g,sub)=>') },
  { id: 'R-57', name: 'r35 接入页六库分项 + 供数单位上下联动',
    doc: '数据接入页不再展示全量单表，改 2×3 六库分项（每库独立分页每页 5 条）；供数单位汇总 8 列、每页 6 条，点击单位行后六库分项明细仅显示该单位数据并高亮 .uon、mgtop 显示已选单位，再次点击取消联动（G50 用户指令 ②）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => (mg0.match(/data-ak="/g)||[]).length===6 && mg0.includes('六库分布') && mg0.includes('联动明细') && src.includes("let ACC_KPI='cat'") && src.includes("ACC_KPI='cat';PGS.acc=0;renderManage()") && src.includes("pagerHTML('acc',rs.length,ACC_DETAIL_SIZE)") },
  { id: 'R-58', name: 'r35 治理页按库重构（规则 / 工单闭环 / 标准目录 / 库特性）',
    doc: '治理成果页整体重构：六库 Tab + 每库治理档案（数据治理规则清单 MOCK_RULES 13 条 / 问题工单闭环台账 MOCK_TICKETS 17 条 / 治理后标准目录及标准字段数量 / 库特性治理分析 + 六格指标小结含工单闭环率）；成果明细表保留（G50 用户指令 ③）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => (mg1.match(/data-lib="/g)||[]).length>=6 && mg1.includes('class="gvarch"') && mg1.includes('class="gvfeat"') && mg1.includes('class="gkpi"') && mg1.includes('数据治理规则') && mg1.includes('数据问题整改台账') && mg1.includes('治理后标准目录') },
  { id: 'R-59', name: 'r35 服务页六库分项并排 + 库特性服务分析',
    doc: '场景服务页不再展示全量单表，改 2×3 六库分项并排（每库：库特性分析 + 服务数/调用量/订阅/调用正常率小结 + 明细表 + 独立分页）；基础库突出核验比对·数据查询共享赋能，专题库突出公示公开·订阅推送主题服务（G50 用户指令 ④）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => (mg2.match(/class="libsec/g)||[]).length===6 && (mg2.match(/class="sceneline"/g)||[]).length===6 && mg2.includes('基础库场景应用') && mg2.includes('专题库场景应用') && (mg2.match(/class="pager"/g)||[]).length>=6 },
  { id: 'R-60', name: 'r35 全站取消自动轮播、统一分页',
    doc: '移除 startAutoRoll / stopAutoRoll 全局轮播（覆盖 r24 G41 意见 7），所有数据区域统一分页承载：LP={acc,ticket,cat,svc} 分区分页 + pagerLib/bindPagerLib；表头 sticky 保留（G50 用户指令 ⑤）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => !src.includes('function startAutoRoll()') && !src.includes('startAutoRoll();') && !src.includes('startCarousel') && src.includes('function pagerLib') && src.includes('function bindPagerLib') && src.includes("pagerHTML('ov',rows.length,OV_SIZE)") && src.includes('SVC_LP_SIZE=3') },
  { id: 'R-61', name: 'r35 下钻库筛选转聚焦高亮（六库并排不空白）',
    doc: 'r35 收口：总览指标分区下钻带库参数，接入页与服务页六库并排展示时将该库筛选转为高亮聚焦（ACC_FOCUS / SVC_FOCUS + .libsec.focus），避免其余五库因筛选而空白（G50 用户指令 ① 下钻可达性）〔r36 收口：原结构按客户反馈废止/迁移，本断言已改写为 r36 终态〕',
    test: () => src.includes("let ACC_FOCUS='',SVC_FOCUS=''") && src.includes('.libsec.focus') && src.includes('ACC_FOCUS=FT.acc.lib') && src.includes('SVC_FOCUS=FT.svc.lib') && src.includes('goManage(z?+z.dataset.goto:0,el.dataset.lib)') },
  { id: 'R-62', name: 'r35 数据层零改动 + 演示数据集仅演示态',
    doc: 'MOCK_ACC 24 / MOCK_ACH 26 / MOCK_SVC 20 明细与既有聚合口径零改动；runAgg byLib 仅补派生计数 updn（已更新目录）/ cur（调用正常）；MOCK_RULES / MOCK_TICKETS 为仅演示态数据集，模板 xlsx 与导入链路（三 sheet 18/17/20）零改动（r35 裁决 D1/D2）',
    test: () => (src.match(/\{id:'SJ-/g)||[]).length===24 && (src.match(/\{id:'ZL-/g)||[]).length===26 && (src.match(/\{id:'CJ-/g)||[]).length===20 && src.includes("if(r.upd==='已更新')b.updn++") && src.includes("if(r.call==='调用正常')b.cur++") && tplOk && tplMsg.includes('TEMPLATE-OK') && !src.includes("name:'治理规则'") && !src.includes("name:'问题工单'") },
  /* ===== N4 r36 四页优化轮专项断言（R-63–R-68） ===== */
  { id: 'R-63', name: 'r36 总览充实（占比分析 + 近期更新）· r37 双栏扩展',
    doc: '数据总览页「占比分析区」（数据更新状态 / 治理成果类型 / 服务类型 三块横条占比图）与「近期更新目录」明细区（G50 r36）〔r37 收口：占比区改左占比条+右「质量五维雷达」双栏（全区/六库切换 SVG + 五维明细条）；近期更新区右并「异常告警」列表〕',
    test: () => ov.includes('id="ovDist"') && ov.includes('id="ovNear"') && (ov.match(/class="dbar"/g)||[]).length>=10 && ov.includes('近期更新目录') && ov.includes('数据更新状态分布') && ov.includes('治理成果类型分布') && ov.includes('服务类型构成') && ov.includes('质量五维雷达') && ov.includes('class="radarbox"') && ov.includes('class="alarmbx"') },
  { id: 'R-64', name: 'r36 总览删「牵头单位」非业务概念',
    doc: 'R5 六库卡删「牵头 xx」文案改「库类型 · 目录 N 个」，治理档案 hint 删「牵头 xx」；LIBS.lead 字段仅保留数据层不展示（G50 用户指令 ①）',
    test: () => !ov.includes('牵头') && !mg1.includes('牵头') && !src.includes('lhlead">牵头') && ov.includes(' · 目录 ') && src.includes("${esc(l.type)} · 目录 ${a.n} 个") },
  { id: 'R-65', name: 'r36 接入页顶层大盘指标切换 + 上下联动',
    doc: '取消六库并排形态，改 6 个可点击大盘指标卡（ACC_KPI）+ 上方所选指标六库分布总览（dbar 6 行）+ 下方联动明细（按指标降序 / 供数单位指标为汇总表，点击单位行切回目录明细并联动过滤），分页 12 行 pager 可见（G50 用户指令 ②）',
    test: () => (mg0.match(/data-ak="/g)||[]).length===6 && mg0.includes('id="accOver"') && mg0.includes('id="accTbl"') && (mg0.match(/class="dbar"/g)||[]).length>=6 && mg0.includes('第 1 / 2 页') && src.includes('function renderAccOver') && src.includes('function renderAccDetail') },
  { id: 'R-66', name: 'r36 成果页台账更名 + 字段重梳',
    doc: '「问题工单闭环台账」更名「数据问题整改台账」；成果明细删「结果表」列、修复问题数→问题数据量、补完成日期，mgtop 与六格 KPI 口径同步；治理档案 hint 删牵头（G50 用户指令 ③）',
    test: () => mg1.includes('数据问题整改台账') && !mg1.includes('问题工单闭环台账') && mg1.includes('问题数据量') && !mg1.includes('修复问题数') && !mg1.includes('结果表</th>') && mg1.includes('完成日期') && !mg1.includes('牵头') },
  { id: 'R-67', name: 'r36 服务页删发布状态 + 指标切换 + 场景应用',
    doc: '删「发布状态」筛选 chip 与抽屉徽章/字段行（TAG_DEFS.pub 枚举保留供模板导入链路）；顶部 4 指标改大盘指标切换（SVC_KPI）+ 上方六库分布总览 + 下方各库场景详情（每库「基础库/专题库场景应用」行含场景名与场景类型标签，每库每页 3 行）（G50 用户指令 ④）',
    test: () => !mg2.includes('发布状态') && !src.includes("tg('pub',r.pub)") && !src.includes('<span>发布状态</span>') && (mg2.match(/data-sk="/g)||[]).length===4 && (mg2.match(/class="sceneline"/g)||[]).length===6 && (mg2.match(/class="tagx"/g)||[]).length>=6 && mg2.includes('基础库场景应用') && mg2.includes('专题库场景应用') && src.includes('function renderSvcOver') },
  { id: 'R-68', name: 'r37 数据层与模板零改动 + 版本一致性',
    doc: 'MOCK_ACC 24 / MOCK_ACH 26 / MOCK_SVC 20 明细与聚合口径零改动；MOCK_SVC 20 条 scene 演示字段保留；模板 xlsx 与导入链路零改动（r37 裁决 D3：维持 v2.2 零改动）；r37 新增 MOCK_QUAL/SPEC/SVC_DU 为仅演示态内存数据集，不设模板填报列；build-2.17.0 六处一致无 2.16.0 残留',
    test: () => (src.match(/\{id:'SJ-/g)||[]).length===24 && (src.match(/\{id:'ZL-/g)||[]).length===26 && (src.match(/\{id:'CJ-/g)||[]).length===20 && (src.match(/\{id:'CJ-[^']*',scene:'/g)||[]).length===20 && (src.match(/build-2\.17\.0/g)||[]).length===6 && !src.includes('build-2.16.0') && tplOk && tplMsg.includes('TEMPLATE-OK') && src.includes('const MOCK_QUAL=[') && src.includes('const SPEC={') },
  /* ===== N4 r37 治理指标对齐轮专项断言（R-69–R-75） ===== */
  { id: 'R-69', name: 'r37 KPI 8 卡质量着色（三色预警状态色）',
    doc: '质量综合得分固定绿顶边 #52C41A（正常态）；标准落标覆盖率 <80 黄顶边 #FAAD14（预警态）；数据更新及时率 =已更新目录÷接入目录（A.upd 派生）；三色为状态色（绿正常/黄预警/红告警），与涨跌语义色无关（r37 方案 B · 清单第五部分）',
    test: () => (ov.match(/<span class="kt">/g)||[]).length===8 && ov.includes('border-top-color:#52C41A') && src.includes("[qs,'质量综合得分','分',1,'border-top-color:#52C41A']") && src.includes("rate1<80?'border-top-color:#FAAD14':''") && src.includes("const tim=A.n?+((A.upd['已更新']||0)/A.n*100).toFixed(1):0") },
  { id: 'R-70', name: 'r37 质量五维雷达 + 安全合规小计',
    doc: '占比分析区右侧「质量五维雷达」：radarSVG（viewBox 260×186，五边形网格 + 数据多边形 + 五维标签）+ radarbox/radarinfo 五维明细条（完整性/唯一性/准确性/一致性/及时性）；全区口径 = 六库按接入数据量加权（QUAL_W [.25,.25,.2,.15,.15] · qualAllDims/qualAllScore）；rchip 全区/六库切换（data-rq）',
    test: () => ov.includes('质量五维雷达') && ov.includes('class="radarbox"') && ov.includes('class="radarinfo"') && ['完整性','唯一性','准确性','一致性','及时性'].every(k=>ov.includes(k)) && src.includes('function radarSVG(') && src.includes('const QUAL_W=[.25,.25,.2,.15,.15]') && src.includes('function qualAllDims()') && src.includes('viewBox="0 0 260 186"') && src.includes('const qualCls=s=>') && ov.includes('class="rchip') },
  { id: 'R-71', name: 'r37 异常告警列表（预警规则联动）',
    doc: '近期更新目录右并「异常告警」：alertRows 按 5 条预警规则聚合——工单逾期红 / 质量综合分<70 红 <80 黄 / 脱敏覆盖率<80% 黄 / 异常访问告警红（多库聚合 1 行）；红=告警 / 黄=预警图例随区展示；r37 数据集下共 4 行（2 红 2 黄）',
    test: () => ov.includes('异常告警') && ov.includes('红=告警 / 黄=预警') && (ov.match(/class="alrow r"/g)||[]).length===2 && (ov.match(/class="alrow y"/g)||[]).length===2 && src.includes('function alertRows()') && src.includes("t.st==='逾期'") && src.includes('低于 70 红线') && src.includes('低于 80 预警线') && src.includes('脱敏覆盖率 ${q.mask}%，低于 80%') },
  { id: 'R-72', name: 'r37 演示态数据集与口径自洽',
    doc: 'MOCK_QUAL 6 库（dirty 合计 3,710 与 H.fixes 问题数据量口径自洽；sens 合计 126；stdR 六库按接入数据量加权得全区落标率，不用治理字段÷接入字段——分子跨成果记录重复计数会虚高）与 SPEC 六库专项特色 30 项、SVC_DU 调用部门数均为仅演示态内存数据集，不设模板填报列，模板 xlsx 与导入链路零改动（r37 裁决 D3）',
    test: () => qDirty===3710 && qStdR===6 && src.includes('脏数据合计 3,710 与问题数据量口径自洽') && ((src.match(/const SPEC=\{[\s\S]*?\n\};/)||[''])[0].match(/\['[^']+',\s*'[^']+'\]/g)||[]).length===30 && src.includes("const SVC_DU={pop:14,legal:11,credit:12,geo:9,marriage:6,death:5}") && src.includes('仅演示态内存数据集，不设模板填报列') && tplOk && tplMsg.includes('TEMPLATE-OK') },
  { id: 'R-73', name: 'r37 工单五态闭环漏斗（tst 标签族）',
    doc: 'MOCK_TICKETS 17 张扩展五态：待分派 1 / 整改中 2 / 复核 2 / 已销项 11 / 逾期 1；成果页 mgtop「工单闭环漏斗」五态计数（fs 标签，逾期红框 #F5222D）；状态列改 tst 标签着色；closed 判定 st===已销项',
    test: () => (src.match(/st:'已销项'/g)||[]).length===11 && (src.match(/st:'整改中'/g)||[]).length===2 && (src.match(/st:'复核'/g)||[]).length===2 && (src.match(/st:'待分派'/g)||[]).length===1 && (src.match(/st:'逾期'/g)||[]).length===1 && src.includes("['待分派','整改中','复核','已销项','逾期']") && src.includes('工单闭环漏斗 · 全站 17 张') && src.includes("tst:    {label:'工单状态'") },
  { id: 'R-74', name: 'r37 六库卡质量徽章 + 专项副行 + 库详情抽屉',
    doc: 'R5 六库卡：标题行质量 qbadge 三色徽章（qualCls 绿≥80 / 黄 70–80 / 红<70）+ lsubspec 专项指标副行前 2 项 + 「专项 N 项 ▸」按钮（6 卡）；按钮 stopPropagation 唤起 openLibDrawer 库详情抽屉（质量五维 / 安全合规 / 专项特色全量 / 治理与服务概况 / 落标覆盖率）',
    test: () => (ov.match(/class="qbadge /g)||[]).length>=6 && (ov.match(/class="lsubspec"/g)||[]).length===6 && (ov.match(/专项 \d+ 项 ▸/g)||[]).length===6 && src.includes('function openLibDrawer(') && src.includes('data-libd=') && src.includes('e.stopPropagation()') && src.includes('openDrawer(`<h2>${esc(l.name)}</h2>') },
  { id: 'R-75', name: 'r37 接入/服务页库类型筛选 + 同步频次列 + 调用部门数',
    doc: '数据接入页与场景服务页筛选组补「库类型」chip（FT.acc.lt / FT.svc.lt，libOf(r.lib)?.type 匹配）；接入明细表补「同步频次」列（MOCK_ACC freq 现成字段）；场景服务页每库小结补「调用部门 N 家」（SVC_DU 演示常量）',
    test: () => (src.match(/\{label:'库类型',key:'lt',vals:/g)||[]).length===2 && src.includes("(!f.lt||libOf(r.lib)?.type===f.lt)") && (src.match(/同步频次/g)||[]).length===2 && mg0.includes('同步频次') && mg2.includes('调用部门') && src.includes('调用部门 ${SVC_DU[l.key]||0} 家') },
];


/* ---- 执行 ---- */
let fails = 0;
console.log('=== verify-rules.js · build-2.17.0（PRD v2.2.0 · N4 r37 · 治理指标对齐轮）===');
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
