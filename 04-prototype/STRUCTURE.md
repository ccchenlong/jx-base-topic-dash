# 04-prototype/ 结构说明（build-2.17.0，N4 r37 / PRD v2.2.0 · 治理指标对齐版）

> **N4 r37（2026-12-01）治理指标对齐轮（build-2.17.0）**：G51 裁决未出，用户给出《4 基础库 + 2 专题库治理大屏指标清单》74 项要求参考完善（视作打回），四项裁决全采纳推荐（D1 方案 B 质量+预警体系 / D2 六库卡副行+库详情抽屉 / D3 模板 v2.2 零改动 / D4 引入三色预警）。实施：①数据层新增仅演示态数据集 `MOCK_QUAL`（六库五维 comp/uniq/acc/cons/timel + dirty/fixed/sens/mask/alrt/stdR；dirty 3,710 与 H.fixes 自洽 / sens 126 / stdR 按接入量加权 94.9%）、`SPEC`（六库专项特色 30 项）、`SVC_DU`（调用部门数）；`MOCK_TICKETS` 扩五态 1/2/2/11/1 + `TAG_DEFS.tst` 第 11 类标签族；MOCK_ACC/ACH/SVC 明细与 runAgg 零改动；②总览 KPI 5→8 卡（+质量综合得分/标准落标覆盖率/数据更新及时率/敏感字段识别）+ 占比区右侧质量五维雷达（全区/六库切换）+ 近期更新区右侧异常告警（2 红 2 黄）+ R5 六库卡质量三色徽章/专项副行/「专项 N 项 ▸」抽屉；③接入页库类型 chip + 同步频次列；④成果页 mgtop 96px 工单闭环漏斗 + 状态列 tst 着色；⑤服务页库类型 chip + 调用部门数。**缺陷修复**：落标率口径 127% 虚高（改 stdR 加权）/ 雷达 SVG 计算高 0（固定 110px + width 48%）/ .ovdist 三列 grid 吞噬内嵌 grid（外层改 1fr）/ countUp 虚拟时间动画中间值（?shot=1 直出终值）/ 告警 7 行拥挤（异常访问聚合 1 行）。五段幂等补丁 53 步全 OK；verify-rules **75/75 ALL PASS**（17 条历史断言改写 + R-69–R-75 新增）；交互探针 26/26 PASS + 四张截图目检；**模板 xlsx 与导入链路零改动**。

> **N4 r36（2026-12-01）四页优化轮（build-2.16.0，历史层）**：用户四点指令用户四点指令——①数据总览页解决页面空洞：新增「占比分析区」（数据更新状态 / 治理成果类型 / 服务类型三块 dbar 占比条，聚合 A.upd / H.type / S.stype 零新增数据）+「近期更新目录」明细区（lastd 降序每页 6 条、点击行开抽屉）；R5 六库卡删「牵头 xx」文案（lead 非业务概念，改「库类型 · 目录 N 个」）；②数据接入页取消 r35 六库并排形态，改顶层大盘指标切换（接入目录 / 接入记录 / 接入字段 / 存储总量 / 供数单位 / 已更新目录六指标卡，全局 ACC_KPI）+ 上方「所选指标六库分布」总览区（208px）+ 下方联动明细区（按所选指标降序、指标列 hot 高亮，每页 12 条；「供数单位」指标显示单位汇总表并联动）；③数据成果页「问题工单闭环台账」更名「数据问题整改台账」，成果明细重梳 9 列（删「结果表」、修复问题数→问题数据量、补「完成日期」）；④场景服务页删「发布状态」（筛选 chip 与抽屉徽章/字段行，TAG_DEFS.pub 枚举保留供导入链路），顶部 4 指标改大盘指标切换（累计调用 / 服务项 / 订阅用户 / 调用正常率，全局 SVC_KPI）+ 上方六库分布总览区 + 下方各库服务场景详情（每库 3 行 + 「场景应用」行：场景名称 + 场景类型标签，scenes 由 MOCK_SVC scene/sctype 派生）。实施：五段幂等补丁（28+6+3+21+10 步全 OK）+ 缺陷修复（renderAcc* 函数声明提升覆盖 / renderOvDist bar() 参数错位 / accKpiVal cat 计数 / MOCK_SVC 补 scene / 单位联动指标切换 / 布局裁切）；verify-rules **68/68 ALL PASS**（24 条历史断言改写 + R-63–R-68 新增）；交互探针 29/29 PASS + 四张截图目检；**数据层 MOCK_* / runAgg 聚合口径与模板 xlsx 零改动**（MOCK_SVC 仅补 scene 演示字段）。

> **N4 r35（2026-12-01）客户反馈重构轮（build-2.15.0，历史层）**：用户五点指令——①总览 R2 KPI 9→5 卡（删 治理成果/修复数据问题/接入目录/治理字段/场景服务，新增「供数单位数」）、删 R3 治理主区与 R4 服务成效区、R5 六库身份卡展开为「六库分项分析」（3×2 大卡，每库 7 指标 + 指标分区下钻）；②数据接入页不再展示全量单表，改 2×3 六库分项 + 供数单位汇总上下联动；③治理成果页按库重构（治理规则 / 问题工单闭环台账 / 治理后标准目录及标准字段数 / 库特性治理分析）；④场景服务页改 2×3 六库分项并排（库特性服务分析）；⑤**所有页面数据区域取消自动滚动，统一分页**。四项裁决：D1=治理后标准目录数口径取「已更新目录数」/ D2=新增 MOCK_RULES(13)+MOCK_TICKETS(17) 仅演示态数据集 / D3=R2 五卡 / D4=按指标分区下钻。实施：三段幂等补丁（28+13 步，二跑全 SKIP）+ 收口修正（接入页单位汇总每页 6 条、删所属库 chip、下钻库筛选转高亮聚焦；服务页弃库 Tab 改六库并排消除留白；清理 #ovGov/#ovSvc 死 CSS）；verify-rules **62/62 ALL PASS**（35 条历史断言改写 + R-54–R-62 新增）；四渲染面冒烟 + 交互探针 25/25 PASS + 四张截图目检；**数据层 MOCK_* / runAgg 聚合口径与模板 xlsx 零改动**（runAgg byLib 仅补 updn / cur 派生计数）。

> **N4 r34（2026-12-01）展示字段与模板调整轮（build-2.14.0，历史层）**：用户指令五项——①数据接入页删 记录编号/共享属性/开放性 三列、增 更新时间点/数据时间范围/最后更新时间 三列（MOCK_ACC 24 条补 tpoint/trange/lastd 演示值，渲染 `${esc(r.tpoint||'—')}` 缺失显「—」，R-02 未知≠0）+ 供数单位汇总 5→8 列（+覆盖库数/已更新目录/记录数占比，unitSummary 由现有字段派生、runAgg 零改动）；②治理成果页沉淀文档分析项全删（图例 achCoreTypes 4 类、chip 过滤沉淀文档、hint「治理执行类成果 N 项」）+ 删 记录编号/质检通过率（7 条沉淀文档台账记录保留）；③场景服务页删 记录编号/服务编码（两表 10→9 列）；④模板 v2.2（22/19/21→18/17/20：接入删 记录编号/共享属性/数据分级/开放性、成果删 记录编号/结果表名称、服务删 记录编号）+ 导入链路重写（MAP_* 键 18/17/20、查重改同名同库更新定位、记录编号 PFX SJ/ZL/CJ + nextId 自动生成）；⑤其余页面结构、字段、展示逻辑与既有数据口径不变。verify-rules **53/53 ALL PASS**（R-09/11/15/25/30/41/42/46 同步 + 新增 R-53）；verify_tpl TEMPLATE-OK 18/17/20。**数据层 MOCK_* / runAgg 聚合口径零改动**；基准值 A.n=22 / A.recs=98,927,536 / H.gvol=91,925,000 / H.fixes=3,710 / S.calls=6,766,960 不变。
> **N4 r30–r33（2026-12-01）G47 用户裁决「打回」三轮快速调整 + r33 文档完善轮（build-2.13.0）**：G47 附 2 张截图批注（①红框圈定需 PRD 覆盖的数据区块：导语条 / R1 KPI / R2 治理成果 / R3 服务成效 / R4 六库卡；②红色手写「去掉这个描述」指向 R2 左面板标题 hint「核心成果 18 项 · 沉淀文档另计」）。r30 只读分析轮（用户裁决「不按阶段、取截止目前总数」）；r31 需求分析轮（先分析后改：红框区「一格两区」拆 R2 三面板并列——数据接入·六库目录分布 1fr｜治理成果·四类成果构成 1fr｜六库治理贡献排名 1.35fr，删与 R1 KPI 重复的 6 个指标卡）；r32 去重轮（坐实两处重复：模块A 分库目录数 ↔ R4 副指标接入目录数/目录贡献、R4 副指标治理后数据量 ↔ R2 排名表分库列 → R2 收两面板 1fr/1.5fr 只留治理职责、R4 六库身份卡成唯一按库呈现模块【四要素=目录类型/接入数据量/接入目录数/场景服务项，副指标 3→2】）；r33 文档完善轮（删 hint + coreN 死代码、版本 ×6 升 2.13.0、changelog ◆r33、verify-rules 9 条断言同步 R-23/35/38/39/41/44/48/49/52 → 52/52 ALL PASS、03-prd.md 159→448 行新增第三部分「数据口径与统计规则」§3.1–§3.6）。**数据层 MOCK_* / runAgg / MAP_* 与模板 xlsx 零改动**；基准值 A.n=22 / A.recs=98,927,536 / H.gvol=91,925,000 / H.fixes=3,710 / S.calls=6,766,960 不变。

> **N4 r22（2026-11-27）需求彻底重构（G37 五点意见）**：全新编号段 F-201–F-232（32 功能点）+ 业务规则 R-01–R-17（17 条）。历史设计废止项：TOP5 接口调用口径、库资源门户下钻、通用版模板、平台快照兜底。当前有效结构见下节「N4 r24 产物」；r22 / r23 产物表及以下全部章节均为**历史层**（仅作演进留痕，不再作为本版架构依据）。

> **N4 r23（2026-11-30）界面重构（G40 用户裁决 B · 6 条意见）**：① 首页去红框模块/内容描述并整页重构（结论条 + 4 hero/6 mini KPI + 治理主区 + 服务区 + 六库身份卡五区网格）；② 总览三连击弹窗只留「数据总览 / 数据管理」，导入与模板入口移至管理页三连击弹窗；③ 管理页去掉「数据管理」标签与模块小标题、Tab 胶囊居中于 subnav；④⑤ 治理成果/场景服务两页以「堆叠条 + 图例行 + 统计格 + 六库紧凑表」消除分布留白与矩阵拥挤；⑥ 以政务汇报视角把治理成效升格为总览视觉主角（成果谱系 / 三项达标 + 本期治理亮点 / 六库贡献排名）。数据层 MOCK_* / runAgg / MAP_* / pagerHTML 零改动。

> **N4 r24（2026-11-30）G41 用户裁决 B · 10 条意见修订（build-2.7.0）**：① KPI 由 4 hero 升 5 hero——「接入数据量」与「治理后数据量」并列展示（MOCK_ACH 22 条补 `gvol` 字段，runAgg 聚合 `H.gvol` / `byLib.gvol`，合计 87,815,000；MAP_ACH 已有「治理数据量(条)→gvol」映射，模板 xlsx 零改动）；② 版本标识 `build-2.7.0` 由 `.buildtag{display:none}` 隐藏（DOM 保留供溯源）；③⑧ 治理成果的「沉淀文档」统计格全部替换为「治理后数据量」（总览 stat4x / qhi、管理页 mgtop / stat4x / 明细表「治理数据量」列 / 详情抽屉）；④ 解释性文字全部去除（qnote / 全部 ksub / ringnote / svchero .d）；⑤ 治理质量三项亮点改 `grid repeat(3,1fr)` 等高铺满；⑥ 服务成效左列删说明 + 健康环压缩 104→88px，stat3x 三块完整展示；⑦ 新增 `startAutoRoll()` 全局列表自动轮播（40ms/1px、到底停留 1.6s 回顶、hover 暂停、仅 `.apiscroll/.tblscroll/.apiwrap`，分页区不轮播 R-17 不变；表头 sticky 常驻、apiwrap 标题置于滚动区外）；⑨ 说明文字改 `h4 > .ht > .hint` 同行置于标题后（总览/管理页接口明细、服务类型分布「场景类型」）；⑩ 顶栏品牌块绝对居中。

> **N4 r25（2026-11-30）G42 用户裁决 B · 领导视角界面优化（build-2.8.0）**：① 色彩体系归并为「蓝阶 + 橙阶 + 绿/红语义 + 中性灰」4 色相（`--blue4` #1E9FFF→#74A8FF，删除 `--purple/--teal`；成果/服务/场景类型标签由紫/青重映射至蓝/橙/灰；明细表「所属库」彩色标签改纯文本 + 库色点 `.libcell`；六库卡去除与名称重复的 lib 标签）；② KPI 层级强化（hero 26→28px / mini 21→17px）；③ 重复模块归并（总览 stat4x 与 hero 重复、治理亮点 qhi 与 KPI 重复、服务成效 svchero 大数与 hero 重复、管理页 stat4x/stat3x/svchero 与 mgtop 重复，全部删除；「产出结果表」并入六库排名标题 hint）；④ 三项达标改 `.qfill` 均布铺满；⑤ 健康环 88→110px 并以「调用正常率」为环心。r24 十条意见（5 hero / 版本隐藏 / gvol / 全局轮播 / 说明移标题后 / 顶栏居中）全部保持；模板 xlsx 零改动。

> **N4 r26（2026-11-30）G43 用户裁决 B · 8 条意见修订（build-2.9.0）**：① R2 11 张 KPI 卡统一外框（hero 去渐变与 3px 蓝顶边、归白底基线，仅数字字号层级差异化 hero 28 / mini 17，D1 依据：一级结论数 vs 二级佐证数、9 位 vs 3 位量级）；② 总览 R3-1 删「沉淀文档」投影（新增 `achCoreTypes()` 按剩余 14 项重算占比 28.6/28.6/21.4/21.4，标题改「四类成果构成」+ hint 明示 14/21 口径；管理页 5 类全量台账保留可查，更正 r24 ③⑧「全部去除」表述）；③ R3-2 三项达标保留（总览唯一质量/状态类指标）并压缩列宽 `.95fr→.72fr`；④ R3-3 新增「治理后数据量(条)」列（第 2 列，colgroup 21/21/12/14/14/18，六库合计 87,815,000 与 R2 hero / mgtop 三处一致，贡献条口径不变）；⑤ 行高重划 `46/122/310/280/144`（总高守恒 950px，治理:服务 1.64:1→1.11:1，取各栏内容最小可读高度+余量）；⑥ 「完整接口调用明细」→「接口调用明细」（总览 + 管理页两处，hint 点明发布/调用状态与调用次数）；⑦ 管理页 subnav 撤销，Tab 胶囊悬浮于顶栏左侧、返回按钮入右上 `.meta`，`main` 上移 48px（`.mggrid` 902→950px，明细首屏多显约 1.6 行，有效内容占屏比 88.5%→93.0%）；⑧ 明细表 `emptyRow()` 空态行 + 成果类型分布口径 hint（真实零值 0 与未知「—」口径不变）。**数据层 MOCK_* / runAgg / MAP_* / pagerHTML / 模板 xlsx 零改动**；全站口径 21 项成果 / 90,321,909 接入 / 87,815,000 治理后数据量 / 6,524,026 调用不变。

> **N4 r29（2026-11-30）G46 用户裁决 · 2 条意见修订（build-2.12.0）**：① R1 删除 r28 新增的行尾「接入情况分析」面板（accpanel 废止），.ovkpi 恢复 repeat(5,1.2fr) repeat(4,1fr) 9 卡满铺，消除空位；A.share/A.open/A.upd 聚合保留（管理页明细标签在用）；② R3 左栏消除留白（用户三问裁决 D1=数据目录分布 / D2=按目录数据量 / D3=纵向三段）：谱系行压缩（legrow min-height 30→16px、字号 13→12px），底部新增 .acc2 并排两块——「接入数据目录分布」（六库目录数横向条 6 行，A.byLib 聚合）+「数据量分布」（22 条有效目录按接入数据量降序 cbar、作废剔除、libColor 库色着色、.apiscroll 自动轮播），数据为 MOCK_ACC 现成聚合、零新增字段。**数据层 MOCK_* / runAgg / MAP_* 与模板 xlsx 零改动**；全站口径 A.n=22 / A.recs=98,927,536 / H.gvol=91,925,000 / S.calls=6,766,960 不变。


> **N4 r28（2026-11-30）G45 用户裁决 · 5 条意见修订（build-2.11.0）**：① R1 KPI 11→9 卡（移除 存储总量/供数单位——仅总览展示层，管理页 mgtop 与供数单位汇总保留）+ 行尾内嵌「接入情况分析」面板（共享属性/开放性/更新状态三组堆叠分布条，复用 A.share/A.open/A.upd 已有聚合、零新增字段，.ovkpi 列宽 repeat(5,1.2fr) repeat(4,1fr) 330px）；② R4 左侧两列与 R3 整体宽度对齐（.ovsvc 改 .72/1.02/1.26fr，前两列合计 1.74fr 与 R3 上下分界一致，放弃逐格对齐）；③ R3 移除「治理质量 · 三项达标」中栏（qfill 渲染与断言删除，.ovgov 两栏 1.74/1.26fr）；④ R5 六库卡改 A1 主副分层（.mmain 主指标接入数据量 19px+占全区比 + .msub3 三列副指标 接入目录数/治理后数据量/场景服务项 + 保留目录贡献与 libbar，文字元素 24→9，.m6 全删）；⑤ 顶部菜单 #mgTabs 胶囊改按钮式 Tab（1px 边框 8px 圆角、on 蓝底白字、无下划线；三连击弹窗 #topMenu 保持不变）；模板 xlsx v2.1-r28 内容修复 + 新增《导入模板设计说明》。

> **N4 r27（2026-11-30）G44 用户裁决 B · 5 条意见修订（build-2.10.0）**：① R2 11 卡统一 hero——渐变底 linear-gradient(160deg,#F2F8FF 0%,#FFFFFF 62%) + 3px 蓝顶边全量应用，11 卡同构（标题行+数字+单位行），mini 补单位（个/项/GB/家/项/项）；② R4 与 R3 列宽对齐（.ovsvc 改 1.02/.72/1.26fr）+ 两区 gap 12→10px，服务成效改 .svcrow 横排（环+stat3x 纵列三行）；③ R5 方案 A——六库卡删「应建·已录」，改 6 指标（接入数据量/治理后数据量/接入目录数/治理字段数/场景服务项/接口调用次数）2×3 网格、每项含「占全区」比，libbar 分母改全区接入目录数（R-01 清单态口径归档）；④ 管理页顶栏菜单化（仅管理页生效，总览页品牌保持居中）：品牌块左置、#mgTabs 居中扩为四项（新增「数据总览」返回首页）、移除「返回数据总览」按钮；⑤ 筛选值域修复（libMatch 双向兼容库 key/中文名，修复点「所属库」chip 即 0 行的缺陷）+ 搜索框增强（250px 胶囊放大镜+聚焦光晕）+ 重置筛选按钮 + 供数单位汇总/接口明细空态；MOCK 扩充：ACC+6（SJ-2026-019~024 六库各 1）/ ACH+4（ZL-2026-023~026 四类各 1）/ SVC+4（CJ-2026-017~020 避开 API 接口保明细 10 条），A.recs=98,927,536 / H.gvol=91,925,000 / S.calls=6,766,960。**首页其余区块保持 r26 原样**；模板 xlsx 零改动。

## N4 r37 产物（build-2.17.0，本节为当前真源）

| 文件 | r37 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.17.0**：版本串 ×6 + changelog ◆r37；`MOCK_QUAL`/`SPEC`/`SVC_DU` 演示态数据集 + `TAG_DEFS.tst` + 工单五态；总览 8 KPI（`repeat(8,1fr)`）+ 质量五维雷达（radarSVG / rchip 全区六库切换 / radarinfo 五维明细 / radarstat 安全合规小计）+ 异常告警列表（alarmbx，2 红 2 黄）+ 六库 qbadge 三色徽章 + lsubspec 专项副行 + `openLibDrawer` 库详情抽屉（专项 30 项全量 / 质量五维 / 安全合规 / 落标覆盖率）；接入页库类型 chip + 同步频次列（9 列）；成果页 mgtop 96px 工单闭环漏斗（五态 1/2/2/11/1）；服务页库类型 chip + 调用部门数 |
| `verify-rules.js` | r37 全量修订：17 条锚定 r36 旧结构的历史断言改写为 r37 终态 + 新增 **R-69–R-75** 共 7 条 r37 专项断言；**当前 75/75 ALL PASS**；头注 / 执行行版本同步 build-2.17.0 |
| `_r37_patch.py`（1–5 段） | 五段幂等补丁 23+11+13+4+2 = 53 步全 OK；修复落标率 stdR 加权口径 / 雷达 SVG 高度 / .ovdist grid 陷阱 / countUp shot=1 终值 / 告警聚合 |
| `_r37_verify_sync.py` / `_r37_interact.py` / `_r37_shot.js` 配套 | verify-rules 22 步同步改写；注入探针 26/26 PASS（雷达切换 / 告警三色 / 六库徽章与副行 / 库详情抽屉 / 漏斗五态 / 库类型筛选联动 / 同步频次 / 调用部门 / shot 标志）；四张截图 `_r37_ov.png`、`_r37_mg0/1/2.png` 目检通过 |
| `r37-方案分析报告.md` | 只读分析：清单 74 项逐项覆盖诊断（已覆盖 13 / 可派生 6 / 缺失 55）+ 五根因 + 落位方案 3.1–3.7 + 范围分档 A/B/C + 决策点 D1–D4 |
| `03-prd.md` / `03-prd-功能清单.md` / `prototype-prd.html` / `STRUCTURE.md` / `state.md` / `05-deploy.md` | 文档链同步：PRD 版本绑定 / r37 修订说明 / F-203·F-212·F-215·F-219·F-220 / §3.4.2 八卡口径 / §3.4.5·§3.5·§3.6；功能清单 11 类标签 / 8 卡 / 75 条；对照页版本 / FUNCS / R-09 / SITE_FUNCS；STRUCTURE r37 真源节置顶、r36 降历史层；state 新锁定块 N4 r37 + G51 打回回填 + G52 登记；05-deploy r42 段 |
| `templates/导入模板设计说明.md` | 追加 v2.2-r37 说明：**模板 xlsx 与导入链路零改动**，r37 新指标全部由演示态数据集/派生承载 |

## N4 r36 产物（build-2.16.0，历史层）


| 文件 | r36 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.16.0**：版本串 ×6 + changelog ◆r36；总览新增占比分析区（ovdist 三块 dbar）+ 近期更新目录明细（ovNear 每页 6 条，OV_SIZE=6）；R5 六库卡删「牵头」文案；接入页顶层大盘指标切换（ACC_KPIS 6 项，ACC_KPI 全局态）+ 上区六库分布 + 下区联动明细（ACC_DETAIL_SIZE=12，指标列 hot 高亮；unit 指标显示单位汇总表联动）；成果页台账更名「数据问题整改台账」+ 成果明细 9 列（删结果表 / 问题数据量 / 完成日期）；服务页删发布状态 + 顶层大盘指标切换（SVC_KPIS 4 项，SVC_KPI 全局态）+ 上区六库分布 + 下区各库场景详情（SVC_LP_SIZE=3，每库「场景应用」行 sceneline，MOCK_SVC 20 条补 scene 仅演示态） |
| `verify-rules.js` | r36 全量修订：24 条锚定 r35 旧结构的历史断言改写为 r36 终态 + 新增 **R-63–R-68** 共 6 条 r36 专项断言；**当前 68/68 ALL PASS**；头注 / 执行行版本同步 build-2.16.0 |
| `_r36_patch.py`（1–5 段） | 五段幂等补丁 28+6+3+21+10 步全 OK；修复 renderAcc* 函数声明提升覆盖 / renderOvDist bar() 参数错位 / accKpiVal cat 计数 / MOCK_SVC scene 字段 / 单位联动指标切换 / 分布区 208px 布局裁切 |
| `_r36_interact.py` / `_r36_verify_sync.py` / `_r36_shot.js` 配套 | 注入探针交互冒烟 29/29 PASS（指标切换 / 上下联动 / 场景应用 / 发布状态删除反断言）；verify-rules 同步脚本；四张截图 `_r36_ov.png`、`_r36_mg0/1/2.png` 目检通过 |
| `r36-方案分析报告.md` | 只读分析：用户四点指令 ↔ 现有 DOM 映射、字段可得性与去废盘点、逐页方案与实施风险 |
| `03-prd.md` / `03-prd-功能清单.md` / `prototype-prd.html` / `STRUCTURE.md` / `state.md` / `05-deploy.md` | 文档链同步：PRD 版本绑定 / r36 修订说明 / F-203·F-206·F-212·F-215·F-217·F-219·F-220·F-232 / §3.4·§3.5·§3.6 全面改写为 r36 口径；功能清单对账基线 build-2.16.0 + 68 条；对照页版本 / FUNCS / R-09 / SITE_FUNCS；STRUCTURE r36 真源节置顶、r35 降历史层；state 新锁定块 N4 r36 + G50 打回回填 + G51 登记；05-deploy r41 段 |
| `templates/导入模板设计说明.md` | 追加 v2.2-r36 说明：**模板 xlsx 与导入链路零改动**，MOCK_SVC scene 仅演示态 |

## N4 r35 产物（build-2.15.0，历史层）

| 文件 | r35 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.15.0**：版本串 ×6 + changelog ◆r35（10 点）；R2 五卡（renderOvKpis 重写）/ 删 R3·R4（HTML + renderOvGov·renderOvSvc + 死 CSS）/ R5 六库分项分析（renderOvLibs + .mx7 双列 8 格 + data-goto 分区下钻）；接入页六库分项 + 单位联动（FT.acc.unit / .uon / UNIT_PAGE_SIZE=6）；治理页库 Tab + gvarch 治理档案（gvfeat 库特性 / gkpi 六格含工单闭环率 / MOCK_RULES 13 条 / MOCK_TICKETS 17 条 / 标准目录及标准字段数）；服务页 2×3 六库并排（svcfilter / gvfeat / 每库独立分页）；全站移除 startAutoRoll/stopAutoRoll，新增 LP 分区分页（pagerLib / bindPagerLib / LP_SIZE=5）；ACC_FOCUS/SVC_FOCUS 下钻聚焦高亮 |
| `verify-rules.js` | r35 全量修订：35 条锚定 r34 旧结构的历史断言改写为 r35 终态（含 R-17 自动轮播→全站分页、R-30 反断言），新增 **R-54–R-62** 共 9 条 r35 专项断言；**当前 62/62 ALL PASS**；头注 / 执行行版本同步 build-2.15.0 |
| `_r35_patch.py` / `_r35_patch2.py` / `_r35_patch3.py` | 三段幂等补丁：28 步（总览 + 三模块 + 轮播移除）+ 13 步收口修正（单位分页 / 联动横幅 / 服务页六库并排 / 聚焦高亮 / 死 CSS 清理 / changelog 同步）；二跑全 SKIP；修 `rep` 守卫顺序（幂等判定前置，避免 old 已消失时 FAIL） |
| `_r35_smoke.py` / `_r35_interact.py` / `_r35_verify_sync.py` / `_r35_shot.js` 配套 | 四入口 headless 渲染冒烟（DOM 标记 + console 错误捕获）/ 注入探针交互冒烟（单位联动 / 分区分页 / 下钻聚焦 / Tab 切换，25/25 PASS）/ 校验同步脚本 / 四张截图 `_r35_ov.png`、`_r35_mg0/1/2.png` 目检通过 |
| `r35-方案分析报告.md` | 只读分析：用户 R 编号 ↔ 现有 DOM 映射、7 项新指标可得性表、逐页方案、D1–D4 决策点、实施步骤与风险 |
| `03-prd.md` / `03-prd-功能清单.md` / `prototype-prd.html` / `STRUCTURE.md` / `state.md` / `05-deploy.md` | 文档链同步：PRD 第一部分功能表（F-202–F-222 / F-232）与第三部分 §3.4.2–§3.4.6 / §3.5 / §3.6 全面重写为 r35 口径；功能清单对账基线 build-2.15.0 + 62 条；对照页版本 / FUNCS / R-09 / R-17 / SITE_FUNCS；STRUCTURE r35 真源节置顶、r34 降历史层；state 新锁定块 N4 r35 + G49 打回回填 + G50 登记；05-deploy r40 段 |
| `templates/导入模板设计说明.md` | 追加 v2.2-r35 说明：**模板 xlsx 与导入链路零改动**，MOCK_RULES / MOCK_TICKETS 仅演示态 |

## N4 r34 产物（build-2.14.0，历史层）

| 文件 | r34 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.14.0**：接入页三删三增（renderAccRows/openFullQuery 表头、MOCK_ACC 24 条补 tpoint/trange/lastd、FT.acc 去 share/open、chip 组移除）+ 供数单位汇总 5→8 列（unitSummary 派生 覆盖库数/已更新目录/记录数占比）+ 治理页沉淀文档分析项全删（achCoreTypes/chip 过滤/hint「治理执行类成果 N 项」）+ 删 记录编号/质检通过率 + 服务页两表 10→9 列 + metaBlock 三抽屉删记录编号 + 导入链路 v2.2（MAP_* 18/17/20、impMapSheet 同名同库查重、PFX SJ/ZL/CJ + nextId 编号自动生成）+ 版本串 ×6 升 2.14.0 + changelog ◆r34（7 点） |
| `verify-rules.js` | r34 全量修订：R-09/R-25 版本串、R-11 改 PFX/同名同库断言、R-15 改 18/17/20、R-30 apiscroll 首列改接口名称、R-41 重写（含沉淀文档反断言 + 「治理执行类成果」）、R-42/R-46 emptyRow 计数、新增 **R-53**（r34 专项：三新列 ×24 计数 / 供数单位 8 列 / 五类移除字段全反断言 / TEMPLATE-OK）；**当前 53/53 ALL PASS** |
| `templates/导入模板-结果数据版.xlsx` | **v2.2**（22/19/21→18/17/20）：数据接入删 记录编号/共享属性/数据分级/开放性（示例区 3 行 × 18 列重写）；治理成果删 记录编号/结果表名称（ZL-0001 示例行 17 值重写；openpyxl delete_rows 合并区不迁移缺陷修复：unmerge A24:S24 → merge A22:S22）；场景服务删 记录编号；三 sheet 填报说明追加 v2.2 段 + ④条款改「记录编号由系统自动生成，无需填报」；备份 `templates/_backup/导入模板-结果数据版-v2.1-build2.13.0.xlsx` |
| `templates/导入模板设计说明.md` | v2.2 全面修订：55 字段矩阵、记录编号改系统生成、三 sheet 字段字典表重写、校验规则 2/4/6 条更新（查重改同名同库）、映射链更新 |
| `_r34_patch.py` / `_r34_tpl.py` / `_r34_docs_sync.py` / `_r34_state_sync.py` / `_r34_shot.js`(+3 png) | 37 步幂等补丁（imp-pfx anchor 复写第三次复发 → if-in 守卫修复）、模板幂等改造（openpyxl delete_rows 三坑：合并区不迁移 / max_column 计入已清空格 / 示例块首列与字段表共享物理列不可 delete_cols）、文档链同步（二跑全 SKIP）；截图 `_r34_mg0/mg1/mg2.png` 目检通过 |
| `03-prd.md`（上两级） | 版本绑定 build-2.14.0 + F-223/F-224/R-11/R-15 重写 + §3.1.1 三删三增 + §3.1.2 成果类型/质检通过率/公共头 + §3.3.4 achCoreTypes/achTypes 口径 + §3.4.6 三行 + §3.6 复现清单 53 条/18·17·20 + §3.1 引导句 55 字段 |

## N4 r30–r33 产物（build-2.13.0，历史层）

| 文件 | r30–r33 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.13.0**：r31 .ovgov 拆三面板（1fr/1fr/1.35fr）+ 删 R1 与 KPI 重复的 6 个指标卡 → r32 收两面板（minmax(0,1fr) minmax(0,1.5fr)）+ R4 六库卡四要素 .msub3 两列 → r33 删 R2 左面板标题 hint「核心成果 N 项 · 沉淀文档另计」与 renderOvGov coreN 死代码、版本串 ×6 升 2.13.0、changelog ◆r33（r30–r32 结构沿革收口） |
| `verify-rules.js` | r33 全量修订：R-23（四类成果构成 + 「沉淀文档另计」/「接入数据目录分布」反断言 + govtypes）/ R-35（排名表 hint 锚点「产出结果表 26 张 · 分库治理明细」）/ R-38（去 91,925,000 字面断言改 `H.gvol+=Number(r.gvol)||0` 源码聚合断言，规避 countUp 时序抖动）/ R-39·R-48（.ovgov 两栏 1fr/1.5fr）/ R-41（「沉淀文档另计」反断言）/ R-44·R-49（去 1.74fr/1.26fr 断言）/ R-52 整条重写（r30–r33 最终结构：R2 两面板 + R4 按库四要素，含 4 组反断言）；**当前 52/52 ALL PASS** |
| `03-prd.md`（上两级） | **159→448 行**：头部版本绑定 build-2.13.0 + r33 增补标注；F-204/F-205/R-01 重写；**新增第三部分「数据口径与统计规则」**（§3.1 数据源与字段字典 18/19/21 字段表 / §3.2 全局统计规则 8 项 / §3.3 AGG 计算式与基准值 / §3.4 逐模块口径表 / §3.5 模块内容边界与去重规则 / §3.6 开发与测试复现清单 8 项）——基准值全部由 `_r33_metrics.js` vm 执行原型 runAgg 真实导出 |
| `_r33_patch.py` / `_r33_fix.py` / `_r33_metrics.js`(+txt) / `_r33_prd_sync.py` / `_r33_shot.js` | r33 幂等补丁（18 步，rep 加 append 参数）与追加型重复去重（changelog/头注释 3→1）、vm 聚合基准值导出（`__OUT` 显式导出绕过 const 词法作用域）、PRD 同步（5 步二跑全 SKIP）、截图脚本；截图 `_r33_ov.png`（hint 已删、两面板 + 六库卡 2 副指标目检通过）/ `_r33_anno2.png`（批注放大确认） |
| `templates/导入模板-结果数据版.xlsx` | **零改动**（v2.1-r28 22/19/21 字段，C-09 / R-15 不变） |

**r33 基准值（`_r33_metrics.js` 导出，供 PRD §3.3 与测试复现）**：接入 A.n=22 / A.recs=98,927,536 / A.fields=551 / A.gb=137.7 / A.units=10 / A.prev=97,710,675 / A.delta=+1.25%；成果 H.n=25 / H.gfields=863 / H.gvol=91,925,000 / H.fixes=3,710 / H.tables=26 / H.docs=7 / H.rate=98.9% / achQcpass=99.2；服务 S.n=19 / S.calls=6,766,960 / S.subs=189 / S.cur=14 / S.api=10；服务环 87.5%（73.7/10.5/15.8）；六库分库数据全表见 PRD §3.3.1。

## N4 r29 产物（build-2.12.0，历史层）

| 文件 | r29 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.12.0**：见上 r29 两条意见；CSS（.ovkpi 去 330px 满铺 / #ovKpis .accpanel 6 行全删 / legrow 压缩 / .acc2 系列 11 行）、JS（renderOvKpis 删 row() 与 accpanel 拼接改 9 卡满铺 / renderOvGov 加 const A=AGG.acc 与 catLibs/catRecs/maxCatN/maxCatR/libColor 计算及 acc2 HTML）、changelog ◆r29、版本串 build-2.12.0 ×6 全量落地 |
| `verify-rules.js` | r29 全量修订：V1 版本串 ×7、V2 console 行、V3 头注释 +G46、V4 R-24 满铺网格断言、V5 R-47 重写（accpanel / 接入情况分析 / row 调用反断言）、V6 新增 **R-52**（.acc2 CSS + 两标题 + cbar 计数 28 = 6 库 + 22 目录 + 22 条目录·六库 + 合计 98,927,536 条 + MOCK_ACC.filter 反作废断言）；**当前 52/52 ALL PASS**（模板 TEMPLATE-OK：22/19/21） |
| `_r29_patch.py` / `_r29_patch_fix.py` / `_r29_verify_sync.py` / `_r29_docs_sync.py` | r29 幂等补丁（11 步，修复追加型幂等陷阱——rep 加 marker 参数后 11/11 SKIP）、去重修复、校验规则同步（7 步）、本文档链同步；配套截图 `_r29_ov.png` / `_r29_mg0.png` / `_r29_mg1.png` / `_r29_mg2.png` |
| `templates/导入模板-结果数据版.xlsx` | **零改动**（v2.1-r28 22/19/21 字段，C-09 / R-15 不变） |

## N4 r28 产物（build-2.11.0，历史层）

| 文件 | r28 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.11.0**：见上 r28 五条意见；CSS（.ovkpi 9 卡+accpanel / .ovgov 两栏 / .ovsvc 互换 / .mmain+.msub3 / #mgTabs 按钮式）、JS（renderOvKpis 9 卡+row 分布条 / renderOvGov 删中栏 / renderOvCards A1 主副分层）、changelog ◆r28、版本串 build-2.11.0 ×6 全量落地 |
| `verify-rules.js` | r28 全量修订：R-01 doc 更新、R-07/18/24/26/37/43 kHero 11→9、R-08/R-39/R-43/R-44 锚点更新、R-45 重写（主副分层）、R-23/R-28/R-32 改写或废止确认、新增 **R-47–R-51** 五条验收断言；**当前 51/51 ALL PASS**（模板 TEMPLATE-OK：22/19/21） |
| `_r28_patch.py` / `_r28_verify_sync.py` / `_r28_tpl_fix.py` | r28 幂等补丁（15 步）、校验规则同步（20 步）、模板修复（X0–X7：共享属性字典行 / 示例日期 / 枚举删其他 / 空列 / 示例数据卫生 / 说明注记）；模板备份 `导入模板-结果数据版-r28前备份.xlsx` |
| `templates/导入模板-结果数据版.xlsx` | **v2.1-r28 内容修复**（结构 22/19/21 不变）：①共享属性字典行解除横幅合并并补齐 ②示例日期序列号→真日期 yyyy-mm-dd ③成果类型枚举删「其他」⑤场景服务多余空列删除 + 示例数据卫生（字符串数值/日期归位）+ 填报说明 r28 注记 |
| `templates/导入模板设计说明.md` | **新增**（G45 意见 5 · E1 裁决）：62 字段 × 6 属性矩阵、三 sheet 结构与填写流程、8 条导入校验规则、字段→展示→聚合映射链、D6 注明（唯一键/日期格式暂不强校验、补强留 N7） |

## N4 r27 产物（build-2.10.0，历史层）

| 文件 | r27 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.10.0**：见上 r27 五条意见；CSS（11 卡 hero 渐变+蓝顶边 / R4 列宽与 gap / svcrow 横排 / m6+lhshare / 管理页 brand 条件左置 / msearch+mreset）、JS（renderOvKpis 11 卡同构 / renderOvSvc 横排 / renderOvCards 方案 A 六指标 / libMatch 双向兼容 / bindReset / #mgTabs home 项）、HTML（#mgTabs 四项 / 删 backBtn / 三处搜索框+重置按钮）、MOCK 扩充 14 条（ACC+6 / ACH+4 / SVC+4）全量落地 |
| `verify-rules.js` | **r27 全量修订**：R-01 重写（方案 A 六指标+占全区）、R-03/05/07/08/09/12/17/18/23/24/26/31/37/38/40/41 同步改数与语义、版本串升 build-2.10.0；新增 **R-43–R-46** 四条验收断言；四渲染面 + 源码断言 + 模板结构断言；**当前 46/46 ALL PASS**（模板 TEMPLATE-OK：22/19/21） |
| `_r27_patch.py` / `_r27_verify_sync.py` / `_r27_docs_sync.py` | r27 幂等补丁（36 步 + 修复 2 步）、校验规则同步（19 步 + 补刀 2 步）、文档链同步；配套截图 `_r27_ov.png` / `_r27_mg0.png` / `_r27_mg1.png` / `_r27_mg2.png`（+ crop 件） |
| `templates/导入模板-结果数据版.xlsx` | **零改动**（v2.1 22/19/21 字段，C-09 / R-15 不变） |

## N4 r27 验证记录（2026-11-30，build-2.10.0）

- `node --check` 通过；`_r27_patch.py` 36 步（35 OK / 1 SKIP）+ 修复补丁 2 步；`_r27_verify_sync.py` 19 步（26 OK / 1 SKIP / 2 FAIL，均由补刀与修复覆盖）；`node verify-rules.js` → **R-01–R-46 全部 46/46 PASS**
- 四渲染面 DOM 零 Uncaught / NaN / undefined；四张截图目检通过（总览 11 卡渐变统一含单位行 / R4 与 R3 上下列宽对齐 / 六库卡六指标含占全区与目录贡献；管理页品牌左置 + 四项顶部菜单 + 三模块明细全部有数据 + 搜索/重置醒目）
- 筛选修复运行时验证：点「人口基础库」chip 由 0/0/0 修复为 6/7/5（默认全量 22/25/19）
- 已知现象：headless 截图为 countUp 入场动画中途帧，终值由 verify 的 `data-to` 断言保证（同 r26）；真实浏览器约 1.8s 后到终值
- 修复记录：X13b 删 backBtn 的 marker 写成删除目标本身致逻辑反转 SKIP → F1 直删；X18b 接口明细空态 old 串漏 `</td>` → F2 修正；R-45 CSS 注释「应建·已录」文字进入 ov 快照命中反向断言 → 注释改写「dual 双口径小字行废止」；V7b `data-to="87815000"` 实际 3 处（R-12/R-24/R-26）→ 补刀 cnt=3

## N4 r26 产物（build-2.9.0，历史层）

| 文件 | r26 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.9.0**：见上 r26 八条意见；CSS（KPI 统一 / 行高 / 列宽 / 悬浮页签 / qbar 紧凑 / R5 字号 / 空态行）、JS（`achCoreTypes()` / `emptyRow()` / R3-3 加列 / 两处标题与 hint 更名）、HTML（`#mgTabs` / `#backBtn` 迁入 topbar）全量落地；数据层与交互逻辑零改动 |
| `verify-rules.js` | **r26 全量修订**：R-04/09/22/23/25/32/35 锚点按新 DOM/源码更新，版本串升 build-2.9.0；新增 **R-37–R-42** 六条优化验收断言；四渲染面 + 源码断言 + 模板结构断言；**当前 42/42 ALL PASS**（模板 TEMPLATE-OK：22/19/21） |
| `_r26_patch.py` / `_r26_verify_sync.py` / `_r26_fix.py` / `_r26_docs_sync.py` | r26 幂等补丁（28 步，连跑两次全 skip）、校验规则同步（14 步）、断言修复、文档链同步；配套截图 `_r26_ov.png` / `_r26_ov_final.png` / `_r26_mg0.png` / `_r26_mg1.png` / `_r26_mg2.png` |
| `templates/导入模板-结果数据版.xlsx` | **零改动**（v2.1 22/19/21 字段，C-09 / R-15 不变） |

## N4 r26 验证记录（2026-11-30，build-2.9.0，历史层）

- `node --check` 通过；`_r26_patch.py` 连跑两次全 skip（追加型步骤幂等）；`_r26_fix.py` 修复 subnav 重复 id 与 3 处断言精确化；`node verify-rules.js` → **R-01–R-42 全部 42/42 PASS**
- 无头 Chrome 四渲染面 DOM：零 Uncaught / NaN / undefined；四张截图目检（总览 11 卡统一外框无渐变无蓝顶边 / R3-1 四类铺满无沉淀文档 / R3-2 三项达标保留紧凑 / R3-3 六列含治理后数据量 / R4-3 接口调用明细 / R5 六库卡无重叠；管理页 Tab 悬浮顶栏三段无重叠、48px 空白带消除、三 tab 明细全量非空、0 与「—」合规）
- 已知现象：headless 截图为 countUp 入场动画中途帧（虚拟时间下 rAF 与真实计时不同步），源码有 `setTimeout(dur+120)` 兜底写终值，终值由 verify 的 `data-to` 断言保证；真实浏览器约 1.8s 后到终值
- 修复记录：P10b 漏删 subnav 内旧 `#mgTabs`（重复 id）→ F1 删除；verify 同步脚本 V1/V3/V9 二跑误伤（R-25 排除串被改成 2.9.0、V3 重复行）→ F2/F3 修复；R-41 因 hint「沉淀文档另计」、R-42 因历史层注释合法保留 → F4/F5 改 DOM 精确判定

---

## N4 r25 产物（build-2.8.0，历史层）

| 文件 | r25 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.8.0**：见上 r25 优化；数据层 MOCK_* / runAgg / MAP_* / 模板 xlsx 零改动；CSS 色彩变量归并、`.qfill` / `.libcell` / hero-mini 字号 / ringx 110px；JS 新增 `libCell()` 并替换 6 处明细表所属库列；`verify-rules.js` 同步升级 36 条 |
| `verify-rules.js` | **r25 全量修订**：R-09/12/23/25/26/28/29/32 锚点按新 DOM/源码更新，新增 **R-34–R-36** 三条优化验收断言；四渲染面 + 源码断言 + 模板结构断言；**当前 36/36 ALL PASS**（模板 TEMPLATE-OK：22/19/21） |
| `_r25_patch.py` / `_r25_verify_sync.py` / `_r25_docs_sync.py` | r25 幂等补丁（29 步 + 21 断言）、校验规则同步、文档链同步脚本；配套截图 `_r25_ov.png` / `_r25_mg1.png` / `_r25_mg2.png` |
| `templates/导入模板-结果数据版.xlsx` | **零改动**（v2.1 22/19/21 字段，C-09 / R-15 不变） |

## N4 r25 验证记录（2026-11-30，build-2.8.0，历史层）

- `node --check` 通过；`_r25_patch.py` 连跑两次全 skip + 21/21 断言 PASS（追加型步骤幂等）；`node verify-rules.js` → **R-01–R-36 全部 36/36 PASS**
- 无头 Chrome 四渲染面 DOM：零 Uncaught / NaN / undefined；总览 7/7、mg0 3/3、mg1 3/3、mg2 4/4 关键标记齐全
- 截图目检（总览 / 成果 / 服务三页）：5 hero + 6 mini 层级清晰、治理主区三栏铺满无留白、服务成效环化「调用正常率 83.3%」、明细表所属库列纯文本 + 色点、全站无紫/青残留、无溢出破版
- 校验口径修正：R-12 的 87,815,000 静态文本随 stat4x 删除 → 改由管理页静态值 + 总览 data-to 双断言；R-36 管理页 DOM 含默认页总览 → 改用 `bodyOf()` 限界判断

---

## N4 r24 产物（build-2.7.0，历史层）

| 文件 | r24 角色 |
| --- | --- |
| `index.html` | 活原型 **build-2.7.0**：见上 r24 十条意见；数据层 MOCK_ACC / MOCK_SVC / MAP_* / 模板 xlsx 零改动，仅 MOCK_ACH 补 `gvol` 字段与 runAgg 聚合扩展；CSS 新增 `.pv h4 .ht` / `.tblwrap h4 .ht` / `.topbar .brand` 居中 / `th` sticky / `.tblwrap.apiwrap .apiscroll`；JS 新增 `startAutoRoll()` / `stopAutoRoll()`，init 挂载；`verify-rules.js` 同步修订 |
| `verify-rules.js` | **r24 全量修订**：R-01–R-23 锚点按新 DOM/源码更新（R-07/09/12/17/18 改 5 hero / 2.7.0 隐藏 / gvol 自洽 / startAutoRoll），新增 **R-24–R-33** 十条意见验收断言；四渲染面 + 源码断言 + 模板结构断言；**r24 当时 33/33 ALL PASS（历史层）**（模板 TEMPLATE-OK：22/19/21 字段，含「治理数据量(条)」） |
| `_r24_patch.py` | r24 幂等补丁脚本（34 步精确替换 + 13 项自校验）；配套截图 `_r24_shot_*.png` / `_r24_c_*.png` 与四渲染面 dump `_r24_ov.html` / `_r24_mg0~2.html` |
| `templates/导入模板-结果数据版.xlsx` | **零改动**：v2.1 治理成果 19 字段中已含「治理数据量(条)」，`MAP_ACH` 映射天然对齐 `gvol`（C-09 / R-15 不变） |

## N4 r24 验证记录（2026-11-30，build-2.7.0）

- `node --check`：index.html 内嵌脚本语法通过；`node verify-rules.js` → **R-01–R-33 全部 33/33 PASS**（模板断言 TEMPLATE-OK）
- 无头 Chrome 四渲染面 DOM 复核 22/22 PASS：5 hero + 6 mini、治理后数据量 87,815,000、无 ksub/qnote/ringnote/.d、qhi 3 项铺满、stat3x 三块完整、说明在标题后、零 NaN/undefined
- 截图目检并修复：① apiwrap 整体轮播导致标题滚走 → 表格包内层 `.apiscroll`、标题置于滚动区外；② 轮播表头滚走 → 滚动区表格 `border-collapse:separate` + `overflow:visible` + `th{position:sticky}` 三容器表头常驻
- 顶栏居中 / 版本隐藏 / 5 hero 数字溢出 / 治理亮点铺满 / 服务成效三格 逐项目检通过

---

## N4 r23 产物（build-2.6.0，历史层）

| 文件 | r23 角色 |
| --- | --- |
| `index.html` | 活原型 build-2.6.0：**总览页** .ovwrap 五区（ovLead 结论条 46px / ovKpis 4 hero + 6 mini 122px / ovGov 治理主区 1fr / ovSvc 服务区 236px / ovCards 六库身份卡 112px），总览隐藏 subnav 并把 48px 还给内容；**管理页** .mggrid 四行（mgtop 概览条 / chiprow 筛选 / panels2x 4:6 分布+紧凑矩阵 / 全量明细+分页），三模块 mt=0/1/2；三连击白名单追加全部新容器；`setPage` 写入 `#stage[data-page]`。数据层、导入链路（F-223–F-225）、抽屉/分页/筛选交互零改动 |
| `verify-rules.js` | **r23 全量修订**：R-01–R-17 按新 DOM/源码机制重写，新增 R-18–R-23 六条意见验收断言；四渲染面 + 源码断言 + 模板结构断言；**当前 23/23 ALL PASS** |
| `界面重构方案-驾驶舱可视化设计.md` | 智数分析专家团 dashboard-designer 产出的 9 节重构方案（叙事主线 / 网格 / 组件 / 派生指标 / 约束核对 / 落地顺序），为 r23 设计依据 |
| `_r23_css.txt` / `_r23_ov.txt` / `_r23_mg.txt` / `_r23_patch1~3.py` | r23 样式、总览/管理页渲染区与幂等补丁脚本（补丁 3 步骤 6 白名单字面前缀经修正后 7 步全通过） |
| `index-build-2.5.0.bak.html` | 补丁 1 前备份（r22 基线，仅回滚用） |

## N4 r23 验证记录（2026-11-30，build-2.6.0）

- `node verify-rules.js` → **R-01–R-23 全部 23/23 PASS**（模板断言 TEMPLATE-OK：22/19/21 字段）
- `node --check`：index.html 内嵌脚本语法通过；无头 Chrome 四渲染面零 Uncaught / 零 NaN / 零 undefined
- 渲染计数复核：总览 10 KPI（4 hero + 6 mini）/ 治理主区 3 列 / 服务区 3 列 / 6 库卡 / 完整接口明细 10 行；管理三模块 mgtop + panels2x + libmatrix 6 行 + tblscroll + pager 齐全
- 截图目检并修复：服务类型分布图例与「场景类型」小字重叠（面板行高 290→306、图例行高 26→22）；治理质量列补 3 条「本期治理亮点」消除留白

---

## N4 r22 产物（build-2.5.0，历史层）

| 文件 | r22 角色 |
| --- | --- |
| `index.html` | 活原型 build-2.5.0：**双页结构**（page-overview 数据总览默认页 F-202–F-209：KPI 条 / 三段链路带 / 六库身份卡（应建·已录并列）/ 治理成果全景 / 场景服务全景（含完整接口调用明细 R-04）/ 口径披露条；page-manage 数据管理页 F-210–F-222：数据接入 / 数据治理成果 / 场景服务三模块，六库筛选 + 单位汇总（去重 R-08）+ 全量明细分页 20/页（R-17 分页区不轮播）+ 详情抽屉 + 全量查询弹窗）；**统一标签体系**（F-201/R-16：TAG_DEFS 10 类标签族 .tagx，标签即筛选器 .chip）；**聚合引擎** runAgg（C-09：平台汇总一律由明细聚合生成，过滤 状态=作废；MOCK_ACC 18 条目录明细 / MOCK_ACH 22 条成果明细（恰 7 条沉淀文档）/ MOCK_SVC 16 条服务明细）；**导入链路**（F-223–F-225：原生 xlsx 解析器复用 + 结果数据版 v2.1 三 sheet 按列名映射 22/19/21 字段 + 必填/枚举/数值校验 + 记录编号更新定位 + 示例行跳过 + 导入后聚合重算全站刷新）；**三连击分页面**（R-14：总览→#topMenu 页面菜单、管理页→#impPanel 导入面板，R-10 默认隐藏）；导航 setPage/goManage/setMT 暴露 window（供对照页 iframe 联动）；?page=manage&mt=0|1|2 参数直达（verify 渲染面）。保留区：CSS 头 + 装饰层/topbar（数据快照→数据时点）+ modal/drawer/toast；拼接产物（_n4_build.py 幂等重建自 index-build-2.4.25.bak.html） |
| `templates/导入模板-结果数据版.xlsx` | **v2.1（2026-11-27）**：数据接入 22 字段（用户 18 字段 + 追加 存储总量（GB）/共享属性/数据分级（预留）/开放性 4 字段行）；治理成果 19 字段（成果类型枚举补「沉淀文档」+ 示例行 ZL-0003）；场景服务 21 字段（**补「所属库」必填字段行**——原 20 字段缺所属库无法支撑六库分组呈现 F-219–F-222，作为偏差项提请 Gate 裁决）；三 sheet 元数据头 8 字段齐备；示例区扩列同步。v1 原版备份：`导入模板-结果数据版-v1.bak.xlsx` |
| `prototype-prd.html` | 对照页 v2.2.0 适配：4 面板（P1 数据总览 / P2–P4 管理页三模块），右侧 PRD 面板与 03-prd.md v2.2.0 同构（32 功能点 + R-01–R-17 全量）；单 iframe（management.html 两页转历史层）；同源 setPage/setMT 双向联动 + ?mt 降级导航 |
| `verify-rules.js` | **全量重写**：R-01–R-17（PRD v2.2.0 口径），四渲染面（总览 / 管理页三模块 ?page=manage&mt=n）+ 源码断言 + 模板结构断言（templates/verify_tpl.py，openpyxl 解压断言 22/19/21 字段 + 沉淀文档枚举 + 所属库 + 元数据头）；**当前 17/17 ALL PASS** |
| `STRUCTURE.md` | 本文件 |
| 历史层 | `index-build-2.4.25.bak.html`（改造前基线备份）、`_n4_css/_n4_html/_n4_js1/_n4_js2.txt`（拼接部件）、`_n4_build.py/_n4_tpl.py/_n4_tpl21.py/_n4_prd.py`（构建脚本）、`导入模板-通用版.xlsx`、`management.html`（通用版/管理侧历史产物） |

## N4 r22 验证记录（2026-11-27，build-2.5.0）

- `node verify-rules.js` → **R-01–R-17 全部 PASS**（四渲染面零控制台错误；模板断言 TEMPLATE-OK）
- 导入映射端到端测试：模板 v2.1 三 sheet 全部示例行 7/7 通过 impMapSheet（映射 + 必填 + 枚举 + 数值校验 + 库匹配）
- 无头渲染冒烟：总览（10 KPI 卡 / 6 库卡 / 3 链路段 / 完整接口明细 10 行）、管理页三模块（16/21/15 全量明细 + 单位汇总 10 家 + 分页）零 Uncaught 错误
- `node --check`：index.html 内嵌脚本与 prototype-prd.html 内嵌脚本语法通过

---

# 历史层（build-2.4.25 基线 · N6 r29 / PRD v2.0.8 —— 以下内容仅作演进留痕）

## N4 r2 产出形态（用户裁决：原型 + PRD 的结果）

| 文件 | 角色 |
| --- | --- |
| `index.html` | 活原型 build-2.4.16（**r20 大迭代：① 数据接入页移除「字段结构预览」「数据量构成」模块（`#accExtra` 删，目录容器 `flex:1;min-height:120px`）、目录分页 20 条（`DIR_PAGESZ`/`dirPage` + `#dirPager` 页脚「共 N 条目录 · 第 x / y 页（每页 20 条）」+ 上一页/下一页，单位切换重置第 1 页）、目录抽屉改两 Tab（`dirTab(0)` 目录信息 / `dirTab(1)` 已接入字段 N；物理表/源表行、治理表行、数据表 Tab 移除，`dirTablesOf` 保留供 F-049 弹窗）；② 治理页新增「字段级规则（导入）」区块（`#impRuleSec` 插入 ruleMeta 行后 + `renderGovRules()`，逐条展示 规则编号/库名称/库类型/目标表/字段/规则描述/状态，行点击抽屉详情，导入即刷新、未导入隐藏）；③ `impOnFile` 全量重写——五 sheet 按 sheet 名定位（`S(name)`）、列名去 \* 映射（`impIdx`）、表头级校验（`hdrCheck`，rows[1] 为表头，8/6/4/4/5 列缺列文件级阻止）、示例行统一跳过（任一单元格含「示例」整行跳过）、仅 .xlsx（CSV 不再支持）；`impCommit` 重写——数据接入按库名称写 `IMP_LIB_SUM`（键复用 libRecords/libCatalogs/libFields/libSrcTables，libName/libType/libUnit/libScope 随行写入）、数据治理逐条写 `IMP_GOV_RULES`、成果/场景全局一行写 `IMP_ACH`/`IMP_SCENE`、字段明细合并目标扩展 LEDGER_CATS + DIRS 全部快照目录、五视图刷新（`renderUnits`/`renderAccess`/`renderGovRules`/`renderAch`/`renderSceneKpis`）+ 分段回执；④ P3/P6/P7 渲染 per-key fallback（`gv=(k,fb)=>(s&&s[k]!=null)?Number(s[k]):fb`：接入数据量/应建目录数/数据字段数/源表数/成果四 KPI/场景四 KPI 可替换，供数单位/治理规则数/订阅/TOP5 保持快照；popKpisRows 仅 接入数据量/数据字段 可替换）；⑤ 全局声明（`IMP_GOV_RULES`/`IMP_ACH`/`IMP_SCENE`/`DIR_PAGESZ`/`dirPage`）前移至 `curUnit` 前修 TDZ**；r19：通用版「指标数值」解析与展示替换——`impMapIndHeader` 31 列表头校验、行级库名称六库匹配 + 26 项数值校验、示例行/未填报预填行静默跳过、`IMP_LIB_SUM` 写入与 P2/P3/P6/P7 展示替换、countUp 下界钳制**；r18：模板 14 列导入解析与展示映射；r17：表头级全要素校验；r9–r16：导入弹窗交互 / 图标 / 下钻 / 单 sheet / 字段明细 / 英文类型 / 9 列 / 全要素必填逐轮演进。业务快照数据零改动） |
| `templates/导入模板-通用版.xlsx` + `导入模板.zip` | **r20 重构（v1.8.0）：五工作表通用版 + 统一三行结构**——①「数据接入」8 列全部必填（单位\*/覆盖范围\*/库名称\*/库类型\*/库接入数据量\*/应建目录数\*/库数据字段数\*/库接入源表数\*，六库一类一行 21 行预填，示例社会信用基础库（示例）4 行、首行 210,000,000/13/612/18）；②「数据治理」6 列全部必填（规则编号\*/库名称\*/库类型\*/目标表\*/字段\*/规则描述\*，规则细化到字段；示例 4 条 XY-R00x（示例））；③「治理成果」4 列全局一行（流程节点数/治理字段次数/结果表数量/沉淀文档数；示例 452（示例）/851（示例）/45（示例）/7（示例））；④「场景服务」4 列全局一行（累计订阅次数/接口调用次数/服务接口数/规划场景数；示例 746（示例）/125,740,861（示例）/5（示例）/8（示例））；⑤「字段明细」6 列（所属数据目录\*/数据源单位\*/字段名称\*/字段类型\*/字段长度\*/字段说明，示例 5 条引用失信被执行人名单（示例），varchar/int/decimal/date/datetime 全枚举）；**统一三行结构：第 1 行说明行（逐列含义+格式+必填）、第 2 行表头（底色加粗 s=1）、第 3 行起数据**；示例数据统一信用库；删除「指标数值」「数据目录」sheet；zip 重打包（1 member，testzip 通过）；手写最小 xlsx zip（无 openpyxl 依赖）；历史：r19 三工作表（指标数值 31 列一类一行 21 行 / 数据目录 14 列 / 字段明细，示例仅人口库）→ r9–r18 分库模板演进（已删除） |
| `prototype-prd.html` | **原型 + PRD 对照页（r8：锚点滚动根治）**：全页仅两栏 —— 左活原型 + 右 400px 可折叠 PRD 面板，可同时查看。**页面切换不设独立导航，完全使用原型自带菜单**：`#mainnav`（总览驾驶舱 / 库资源门户 / 资源清单）、库资源门户入口卡、`#libTabs`（数据总览 / 数据接入 / 数据治理 / 治理成果 / 场景服务）；500ms 轮询读原型 `.page.active` / 管理侧 `.tabs button.on`，右侧 PRD 自动跟随当前页。管理侧 2 页（大屏原型无入口）保留为 PRD 面板脚注两个小链接；全站公共行为 / 五态表 / R-xx 总表改为每页常驻的「全局口径参考」折叠区块，不再占导航。3 路 iframe 全预加载（`index.html` / `management.html?page=tasks` / `management.html?page=status`），切页只做显隐、零导航，均带 `allowfullscreen`。**iframe 100%×100% 铺满舞台容器**（`framewrap{position:absolute;inset:0}`，纯 CSS，不做任何尺寸计算、不缩小、不加外框 / 灰底 / padding），原型完全按自身 `#viewport` 居中与 `scaleStage()` 渲染，等同独立打开。**顶栏裁切根因**：此前 iframe `src="index.html#page-overview"`，浏览器把锚点元素滚进视口，令 `overflow:hidden` 的 `#stage` 产生 `scrollTop≈22`，顶栏上半被裁、上方露出灰带。**根治**：① `src` 改为 `index.html`（去 hash）；② `ensureNoScroll()` 向大屏原型 iframe 注入 `#stage{overflow:hidden!important;overflow:clip!important}` 并把 `scrollTop` 归零，从根上禁止舞台滚动；③ 撤销 r6/r7 全部错误补丁（16:9 缩小+灰底、`padding-top:26`、`transform-origin:top center`、接管 `scaleStage`）；④ `fit()` 主动调用原型自身 `scaleStage()` 一次，补 PRD 切换改变 iframe 宽度时 resize 未派发的时序。**两个按钮各司其职**：「收起 PRD」在右侧 PRD 面板头部（`.prd-fold`，PRD 可见时出现），「展开 PRD」在原型顶栏下方图例行右端（`.prd-toggle` top:72px/right:5%，仅 `.prd-off` 时显示，不遮挡顶栏时钟 / 巡播 / ⛶ 全屏）。同源 http 双向联动、元素映射悬停高亮；file:// 降级为单向联动。r20：头部/页脚 v1.8.0 + build-2.4.16、P4/P5/P6/P7 六要素重写、R-11/R-12/R-13 r20 口径 |
| `verify-rules.js` | R-01–R-13 双口径校验（R-11 断言 build-2.4.16 + hash 导航；R-12 断言「数据接入导入结果」+ 五工作表通用版模板；**R-13（r20 全量重写）：模块移除断言（`!src.includes('accExtra'/'字段结构预览'/'数据量构成')`）+ 分页断言（`DIR_PAGESZ`/「每页 20 条」/`dirPage=1`）+ 抽屉两 Tab 断言（`dirTab(0)`/`dirTab(1)`，`!src.includes('dirTab(2)')`）+ 五 sheet 断言（`S('数据接入')` 等五个、`IMP_GOV_RULES`/`IMP_ACH`/`IMP_SCENE`）+ 模板 zip 解压断言——workbook.xml sheet 名序列 === ['数据接入','数据治理','治理成果','场景服务','字段明细']、8/6/4/4/6 列带 \* 表头、B 列一类一行（matchAll B 列行号 filter row≥3，说明行不计）、示例标记（「社会信用基础库（示例）」/「452（示例）」/「746（示例）」）、s2 含「细化到字段」、s5 含 varchar/int/decimal/date/datetime 与「失信被执行人名单（示例）」；ls 过滤排除 `~$` 锁文件与「 - 副本」副本；历史：r19 指标解析与展示替换断言 + 31/14/5 列解压断言、r18 14 列断言、r17 表头级断言、r16 全要素断言；渲染环节最多 3 次重试消除无头抖动） |
| `management.html` | 管理侧配套页（P9 建设任务与时限 / P10 数据口径与状态，由 `?page=tasks\|status` 进入）。**产物副本专属改动**：追加 `.page.on,.tcard{animation:none!important}`，避免预加载 iframe 在 display:none 下入场动画卡在起始帧导致内容半透明；产品源未改动 |
| `STRUCTURE.md` | 本文件 |

## 结构形态裁决说明（D-03）

skill 的 N4 规范默认 `index.html + app.js + data-pages-*.js` 三分文件结构；
本产品经用户裁决（挂接说明.txt）为**单文件 HTML 交付**：样式、脚本、图标、内嵌数据全部在
`index.html` 中，无 CDN / 后端 / 数据库依赖，便于平台静态目录挂接与 iframe 嵌入。
故本目录不拆分 app.js / data-pages-*.js，结构与规范差异见下表，Gate 时请一并裁决确认。

| 规范要求 | 本产物落地 | 说明 |
| --- | --- | --- |
| `index.html` 壳层与样式 | `index.html`（约 250KB，8 页 section + 全部样式脚本） | 单文件形态，含产品全部功能 |
| `app.js` 渲染与交互 | 内嵌于 `index.html` 单 `<script>` 块 | 拆分会破坏挂接交付形态（D-03） |
| `data-pages-*.js` 页面数据 | 内嵌数据常量（LEDGER_CATS / AUTH / SERVICE_APIS / UNITS / RULES / SCENES 等，快照 2026-11-16） | 数据与逻辑在源码内分区注释清晰（`/* ===== */` 分块） |
| 校验函数 | **`verify-rules.js`（本目录）**：无头 Chrome 渲染后按 R-01–R-13 双口径校验（渲染 DOM 管界面 / 源码管数据常量；R-13 另检查 6 个模板 xlsx 的 4-sheet 结构），失败回引 03-prd.md 规则原文，`node verify-rules.js` 一条命令可跑 | 另有开发侧 `verify.py`（proto_shots，10 页 74 项 DOM 断言，TOTAL FAIL: 0） |

## 与源原型的关系

- `index.html` 与工作区 `prototypes/基础库专题库大屏/index.html`（历史版本）同源，产物级差异累计：
  顶栏 `build-2.4.7` 版本标识（`#buildTag`）、hash 导航（init 读 `location.hash` + `hashchange` 监听）、
  `window.setPage=setPage` 暴露（供对照页同源联动）、r9 数据接入 Excel 导入与台账多库化、r10 导入弹窗交互（`#modal` + 导入后结果预览 + 错误提示规则）、
  **r11 模板「数据表」sheet + `DATA_TABLES` 派生/导入表 + `LIB_ICONS` 库卡图标 + 目录详情三 Tab（数据表下钻）+ `openAllDataModal()` 全量查询弹窗**；
  业务快照内容与数据常量未改动（导入仅写入内存态，刷新还原为 71 条人口库快照）。
- 后续评审修改（N6）直接在本目录升 build 号迭代，产品侧原型按 N7 同步。

## 五态验收表（详见 project-spec.md「状态名与五态」）

| 状态 | 结论 | 依据 |
| --- | --- | --- |
| normal 正常 | ✓ 满足 | 8 页全量渲染，浏览器抽查无异常值 |
| empty 空态 | ✓ 满足 | 切库即触发「明细待导入」空态、空单位、空规则表，真实可切换 |
| partial 缺项 | ✓ 满足 | 「—」/「待补充」/「部分填报」，未知≠0（R-02） |
| loading 加载 | △ Mock | 页面切换 300ms 淡入 + countUp 入场；静态内嵌数据无网络请求，无骨架屏 |
| error 错误重试 | △ Mock | 刷新 = 重载内嵌数据，网络层失败不存在（挂接平台由浏览器处理） |
| forbidden 403 | — 豁免 | 无登录/权限体系（PRD §12 已知限制、D-01） |

## 验证记录（2026-11-24，build-2.4.4 / r8 锚点滚动根治复验）

- `node verify-rules.js`：R-01–R-11 **11/11 PASS**（exit 0）；`verify.py` 10 页 74 项断言 TOTAL FAIL: 0（产品源原型未动）
- div 平衡 20/20（对照页）、内嵌脚本 `node --check` 通过；`__protoSafeTop` / `__protoFitPatched` / `padding-top:26` / `transform-origin:top center` / `SAFE` / 16:9 计算全部无残留；`allowfullscreen` × 3；`prdToggle` / `prdFold` 各 1
- **排查方法**：此前均在本地 `http.server 8899` 验证；本轮把几何探针临时嵌进产物、通过用户真实预览地址 `127.0.0.1:52481/static-html/...` 加载，才复现现象
- **真因探针**：`.topbar` 的 `computedTop=0 / transform=none / offsetTop=0`（顶栏本身无偏移），但 **`#stage.scrollTop=22`** —— iframe `src` 带 `#page-overview` 锚点，浏览器把锚点滚进视口，令 `overflow:hidden` 的舞台滚动 22px，顶栏上半被裁、上方露出灰带。r6/r7 误判为「顶栏 17~22px 内部偏移」，全是错补丁
- **根治后几何探针（均走用户预览地址，窗口 1920×1143 / 视口 1896×988）**：
  - 展开 PRD：iframe 1496×988（100% 铺满）、`#viewport align=center padTop=0`、`#stage` top=73.3 / scale(0.779167) / origin=960px 540px、`.topbar` **top=73.3**（完整）
  - 收起 PRD：iframe 1896×988（100% 铺满）、`#stage` top=0 / left=69.8 / w=1756.4 / h=988 / bottom=988 / scale(0.914815)、`.topbar` **top=0**（贴顶完整）
  - 两态 `scrollTop=0`、`overflow=clip`、`legacyPatch=false`
- Chrome headless 截图目检（用户预览地址）：收起态 logo / 中文标题 / 英文副标题 / 主导航 / 时钟 / ▶ / ⛶ 全部完整、顶栏紧贴顶部、**无灰带**；展开态顶栏完整、PRD 头部有「收起 PRD」、原型区无展开按钮
- dump-dom 联动复验：点原型 `#mainnav`「库资源门户」→ PRD「库资源门户 P2」，收起按钮「收起 PRD」在 PRD 头部、展开按钮 `display:none`
- 探针与全部临时页已清理，本目录仅余 5 个正式文件（r9 起另含 `templates/` 六库模板）

## 验证记录（2026-11-24，build-2.4.5 / r9 数据接入 Excel 导入）

- `node verify-rules.js`：R-01–R-12 **12/12 PASS**（R-12 为 r9 新增导入断言）；开发侧重抓 8 页 DOM 后 `verify.py` TOTAL FAIL: 0
- 两页内嵌脚本 `node --check` 通过；对照页 P4 面板经注入切换渲染确认 F-046 / F-047 / R-12 / 「零依赖解析」/「导入计入台账态」全部可见；全局口径折叠区同步为 R-01 – R-12
- **端到端实测**（同源 http harness，假 File 触发真实 `impOnFile` 链路）：
  - xlsx：三工作表识别（目录导入 / 字段明细 / 填写说明），3 行解析，单元格与数值正确（「企业基本信息」/ 1850000 / 24 / 每日），备注含「示例行」的 2 行自动跳过
  - csv：标准表头 1 行有效 → 死亡人员专题库台账 +1；非法频率「每小时」被拒（异常行标红、确认按钮禁用）
  - 导入后：`curLib=legal` 目录表显示 2 行（企业基本信息 / 社会组织信息），左侧六库计数 42/2，双口径「台账态 · 明细 73 条（含导入 2 条）」，3D 环 / 更新频率 / 提供方式统计随台账动态更新
  - 截图目检（导入抽屉、导入后资源清单）无灰底 / 无错位 / 无内容缺失
- **实现约束**：D-03 单文件交付，无 CDN / 后端 / 数据库；xlsx 用浏览器原生 `DecompressionStream('deflate-raw')` 解 zip 中央目录 + `DOMParser` 解 XML（inlineStr 与 sharedStrings 双兼容），csv 用引号状态机；导入仅内存态，刷新还原快照，不写盘
- 口径保持：导入内容计入台账态明细，与清单态应建 134 条并列不调平（R-01）；空值显示「—」不计 0（R-02）；模板示例行不参与导入
- 临时 harness / 调试页 / 注入探针全部清理，本目录为 5 个正式文件 + 6 个模板 xlsx

## PRD v1.5.0 关联（r10，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md`：按模块组织的 PRD 全文（§1 全局总则 / §2 P1 九功能块逐块六要素与更新规则推导 / §3 P2 实时六库 / §4 P3 六指标来源与空值处理 / §5 P4 弹窗交互 / §6 导入错误提示规则全表 / §7 P5–P10 六要素简表 / §8 版本关系）
- 权威 `PRD-基础库专题库数据地图.md`（工作区根）升 v1.5.0，增补 §19 模块级 PRD 与导入弹窗、§20 变更记录；`03-prd-功能清单.md` 47 条、`03-prd-preview.html`、`project-spec.md`（PRD v1.5.0 ↔ build-2.4.6、R-12）同步
- 对照页 `prototype-prd.html` 的 `renderPrd` 新增全模块「模块说明（v1.5.0 · 六要素）」区块；P1 定制「全部来自六库资源」与逐块更新规则推导、P2 实时六库、P3 六指标来源与空值、P4 弹窗交互；PRD 面板页脚显示 v1.5.0

## 验证记录（2026-11-24，build-2.4.6 / r10 导入弹窗 + PRD v1.5.0）

- `node verify-rules.js`：R-01–R-12 **12/12 PASS**（R-11 升 2.4.6、R-12 断言 `openImportModal` / `#modal` / 「导入结果预览」）；重抓 8 页 DOM 后 `verify.py` TOTAL FAIL: 0；两页内联 JS `node --check` 通过
- **弹窗端到端**（同源 http harness）：① 弹窗打开且 Escape 关闭 ✅ ② 仅示例行 xlsx → 0 有效行确认禁用 ✅ ③ CSV 2 行 → 导入完成、结果预览表渲染、按钮「已导入」禁用 ✅ ④ 重复导入同文件 → 2 条判定「更新」、台账不重复 ✅
- 截图目检：`n4r18_modal_err.png`（弹窗居中完整、非法频率行标红 + 汇总级错误提示）、`n4r19_modal_result.png`（导入结果预览含新增/更新明细与内存态说明）
- 对照页探针：P1/P4 六要素区块、六库来源、更新规则推导、弹窗描述、PRD v1.5.0 全部命中
- 弹窗实现：`#modal` / `#mmask` + `openModal()` / `closeModal()`；显式关闭按钮 / 遮罩点击 / Escape（扩展全局 keydown）/ 焦点约束（F-042）；`impCommit()` 结果视图含新增/更新明细、跳过示例行/异常未导入回执
- 临时 harness / 探针页 / 本地服务全部清理

## PRD v1.5.1 关联（r11，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.5.1：§3 P2 新增「库卡元素图标」六要素行；§5 P4 模板 3→4 工作表 + 写入规则扩展（目录编码 + `DATA_TABLES`）；**新增 §5.1「数据表下钻与全量查询」两功能块六要素表**；§6 错误提示规则补 4 类（文件级「数据表」表头缺失 / 行级必填与表类型枚举 / 汇总级双区段统计 / 结果级数据表张数）；§8 增加 v1.5.1 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.5.1：§19.3 模板四工作表与写入规则扩展，新增 §21 变更记录；`03-prd-功能清单.md` 47→49 条（F-048/F-049，F-016 改三 Tab）、`03-prd-preview.html`、`project-spec.md`（PRD v1.5.1 ↔ build-2.4.7、R-13）同步
- 对照页 `prototype-prd.html`：P2 补 F-048/R-13/图标映射，P4 补 F-049/三 Tab/四工作表/全量查询/R-13 与两条元素映射，RULES 增 R-13、R-11 升 2.4.7，全模块六要素区块与全局口径参考同步 v1.5.1 / R-01–R-13

## 验证记录（2026-11-24，build-2.4.7 / r11 数据表下钻 + 全量查询 + 库卡图标 + 模板 4 sheet）

- `node verify-rules.js`：**R-01–R-13 13/13 PASS**（R-11 升 2.4.7；R-13 断言 6 个模板 xlsx 均含 `xl/worksheets/sheet4.xml` 即 4 工作表，且过滤 Office 打开时产生的 `~$` 临时锁文件）；两页内联 JS 与校验脚本 `node --check` 通过；对照页注入探针 P2/P4 共 14/14 命中（F-048/F-049/三 Tab/四工作表/全量查询/R-13/v1.5.1 六要素/RULES 13 条）
- 模板生成脚本 `gen_r9_tpl.py` 重新生成六库 xlsx；`check_tpl_r11.py` 校验 6/6 均为「目录导入 / 字段明细 / 数据表 / 填写说明」四 sheet，数据表表头 11 列正确
- **同源 http harness 端到端 23/23 PASS**：① 六库卡图标 SVG×6 + halo×6 ② `LIB_ICONS` 六 key 齐全 ③ `DATA_TABLES` 派生源表/治理表 ④ 目录详情抽屉三 Tab 可切换且数据表 pane 有行 / 字段 pane chips ⑤ 全量弹窗行数 = 全量表数、按「养老保险」搜索命中数正确 ⑥ 4-sheet fixture 解析（目录 2 行 + 数据表 3 行全部 ok）⑦ `impCommit()` 写入 3 张导入表（源表/治理表/结果表 type 正确）⑧ 目录编码 `POP-TEST-001` 存入台账 ⑨ 导入表按目录编码关联抽屉 ⑩ 导入表进入全量查询 ⑪ build 标识 2.4.7
- **排查记录**：`parsed.sheets` 为表名字符串数组，r11 初版误用 `find(s=>s.name==='数据表')` 恒 false（与 r9 目录 sheet 同款问题，目录行靠 `||sheets[0]` 兜底才未暴露）；已统一改为 `parsed.sheets.includes('数据表')`。另截图时 headless 虚拟时间快进 JS 但 CSS 动画按真实时间推进，抽屉/页面截图抓到动画起点 → 临时 shot 页注入 `animation:none/transition:none` 样式后取终态
- 截图目检：`n4r20_libicons.png`（六库卡右上角虚线环内各嵌库元素图标、无文字重叠）、`n4r21_dir_drawer.png`（目录详情三 Tab、数据表 Tab 选中、源表/治理表两行）、`n4r22_all_data.png`（全量弹窗居中、搜索框 + 全量统计「全部 72 张（源表 36 · 治理表 36）」+ 表格无溢出）
- 临时 harness / 探针 / fixture / shot 页与本地 8899 服务全部清理

## PRD v1.6.0 关联（r12，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.6.0：§0 版本绑定（功能点 49→42，F-001–F-007 随 P1 移除）；**§2 改为「P1 总览驾驶舱展示入口已移除」存档说明**（原 §2.1–§2.9 六要素转 details 存档）；§5 P4 模板单工作表 12 列 + 写入规则 v1.6.0（一律「已接入」/ items / start/end）；**新增 §5.2 目录抽屉「数据时间范围」**；§5.1 数据来源改「仅目录台账派生」；§6 错误提示规则修订单工作表口径（新增日期格式行级校验、示例/说明行跳过）；§8 增加 v1.6.0 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.6.0：§19.3 修订单工作表与写入规则，新增 §22 变更记录；`03-prd-功能清单.md` 49→42 条（F-001–F-007 移除占位行、F-046/F-047 单 sheet、F-049 加数据时间范围）、`03-prd-preview.html`（42/13 + R-11 2.4.8）、`project-spec.md`（v1.6.0 ↔ build-2.4.8、R-13 修订、P1/P2 行说明）同步
- 对照页 `prototype-prd.html`：页脚 v1.6.0 / build-2.4.8；PAGES 删 P1（9 页）；P2 补「系统默认页」验收项；P4 六要素全量改单 sheet 口径（含数据时间范围映射行）；RULES R-11 升 2.4.8、R-12/R-13 修订单 sheet

## 验证记录（2026-11-24，build-2.4.8 / r12 总览入口移除 + 模板单 sheet 化）

- `gen_r9_tpl.py` 重写为单工作表「数据目录」（12 列 + 3 示例/库 + 18 行说明随 sheet）；`check_tpl_r12.py` 校验 **5/6 通过**（人口库模板被面板预览锁定 SKIPPED(locked)，仍为旧 4-sheet 版——用户关闭预览后重跑即恢复 6/6）
- **同源 http harness 端到端 19/19 PASS**：① 默认页 `currentPage='page-libraries'` ② 主导航无「总览驾驶舱」按钮 ③ `page-overview` section 与 `PAGE_META` 条目保留（hash 直达不崩）④ CSV fixture 解析 3 行（1 有效 · 1 目录+单位重复 · 1 频率+日期非法）、跳过示例与说明行 2 行 ⑤ 确认导入写入 `st='已接入' / start / end / items` ⑥ 按钮态「确认导入（1 行 → …）」→「已导入」⑦ 真实法人库模板解析 18 行全跳过、0 有效、确认禁用 ⑧ 坏表头文件「解析失败」提示 ⑨ 导入目录抽屉展示「数据时间范围 2020-01-01 ~ 2026-01-01」⑩ `LIB_ICONS` 六 key ⑪ `DATA_TABLES` 72 张（仅派生）⑫ 全量弹窗与 `btnAllData` 保留 ⑬ buildTag build-2.4.8
- `node verify-rules.js`：**12/13 PASS**（R-01–R-12 全过、R-11 升 2.4.8；R-13 因人口库模板未重生成 FAIL，重生成后自动恢复）；`dump_pages.py` 重抓 10 页后 `verify.py` **TOTAL FAIL: 0**（P1 section 存档保留使 R-01–R-10 渲染断言不受入口移除影响）；两页内联 JS `node --check` 通过
- **排查记录**：r11 遗留 `impMapTblHeader` 仅调用无定义的潜在 ReferenceError（「数据表」sheet 解析段），随 r12 删除该段自然消除；模板 sheet 底部 18 行填写说明会被解析为数据行报错 → `impOnFile` 增加 `isGuide` 正则（「填写说明 / 一、二、三、 / N. / ·」起始文本）静默跳过并计入「自动跳过示例/说明行」
- 截图目检：`n4r23_r12_libraries.png`（默认页库资源门户、导航无总览、六库卡右上角图标齐全、布局无异常）、`n4r24_r12_import.png`（Excel 导入弹窗居中完整、build-2.4.8、目标库/文件选择/状态区正常）
- 临时 harness / shot 页 / 8899 服务全部清理

## PRD v1.7.0 关联（r13，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.7.0：§0 功能点 42→43（F-050）；§5 模板双工作表 + 写入规则 v1.7.0（字段合并写入 items）；**新增 §5.3 字段明细导入六要素**；§6 补字段相关错误行（文件级表头 / 行级必填·未登记·重复·长度）；§8 增加 v1.7.0 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.0：§19.3 修订双工作表与字段写入规则，新增 §23 变更记录；`03-prd-功能清单.md` 42→43 条（F-050）、`03-prd-preview.html`（43 条 + R-11 2.4.9）、`project-spec.md`（v1.7.0 ↔ build-2.4.9、R-13 再修订）同步
- 对照页 `prototype-prd.html`：页脚 v1.7.0 / build-2.4.9；P4 六要素全量改双工作表口径（F-050 / 字段合并 / map 弹窗行）；RULES R-11 升 2.4.9、R-12/R-13 再修订

## 验证记录（2026-11-24，build-2.4.9 / r13 字段明细 sheet + 字段导入全链路）

- `gen_r9_tpl.py` 增 FLD_HDR 6 列 + 每库 11 条示例字段（FLD_SAMPLES，首目录 5 字段、其余各 3）+ 双 sheet HOWTO；六库模板 **6/6 生成**（r12 悬留解除：人口库模板已随本轮重生成）；抽检法人库 sheet2 表头 6 列正确
- **同源 http harness 端到端 23/23 PASS**：① 默认页/导航/section 保留（D1×4）② CSV fixture 回归（3 行 1 有效 2 异常 2 跳过 + 「未含「字段明细」工作表」提示 + 确认启用）③ CSV 提交写入 st/start/items ④ 真实法人双 sheet 模板：目录 24 行全跳过 + 字段 11 行全跳过（引用示例目录）+ 确认禁用 ⑤ 坏表头 CSV 失败 ⑥ **字段明细坏表头 xlsx 文件级失败** ⑦ **字段 fixture：5 行（2 有效 / 2 异常 / 1 跳过）、错误原因（重复/长度非数字/所属目录未登记）、导入前预览双区段渲染、按钮「目录 1 行 · 字段 2 条」、提交后 items=['字段A','字段F'] 去重合并正确、状态含「字段登记 2 条」** ⑧ 抽屉数据时间范围 + 字段 chips 含合并字段 ⑨ LIB_ICONS 6 / DATA_TABLES 72 / 全量弹窗 / build-2.4.9
- `node verify-rules.js`：**R-01–R-13 13/13 PASS**（R-11 升 2.4.9；R-13 改双 sheet 二进制检查——sheet1+sheet2 存在且无 sheet3，含 `impMapFldHeader`/`idx['字段名称']`/`idx['字段类型']`/`idx['字段长度']`/`sheets.includes('字段明细')` 断言）；`dump_pages.py` 重抓后 `verify.py` **TOTAL FAIL: 0**；两页内联 JS `node --check` 通过
- **排查记录**：① 块注释内列名分隔 `*/` 提前闭合注释致语法错误 → 改顿号分隔；② `impPreview` 拼接 `rows.length?A:B+字段区段` 三元优先级致字段区段只绑定 false 分支（状态/按钮有字段统计但预览缺失）→ 探针量 `innerHTML` 401→1836 定位，三元整体加括号根治 + harness 补断言；③ `isGuide` 由目录循环局部提升至顶层供字段行复用；④ 字段 sheet 全跳过时不再误显示「未含「字段明细」工作表」
- 截图目检：`n4r25_r13_libraries.png`（默认页库资源门户、导航无总览、build-2.4.9）、`n4r26_r13_import_fields.png`（导入弹窗双区段预览：目录区段 + 字段明细预览 5 行、异常行标红原因、build-2.4.9）
- 临时 harness / fixture / shot 页 / 8899 服务全部清理

## PRD v1.7.1 关联（r14，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.7.1：§0 版本绑定（PRD v1.7.1 ↔ build-2.4.10）；§5 ③ 字段类型建议改英文枚举（varchar / int / decimal / date / datetime / boolean / text，金额用 decimal；varchar 为最大长度、int / decimal 为精度）；§5.3 功能描述补英文类型名；§8 增加 v1.7.1 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.1：§19.3 补字段类型英文口径，**新增 §24 变更记录**；`03-prd-功能清单.md`（F-046/F-050 文案补英文类型）、`03-prd-preview.html`（v1.7.1 / 2.4.10 + R-11 / R-13 行）、`project-spec.md`（v1.7.1 ↔ build-2.4.10、R-13 加 r14 修订）同步
- 对照页 `prototype-prd.html`：页脚 v1.7.1 / build-2.4.10；P4 F-050 补英文类型名；RULES R-11 升 2.4.10、R-12/R-13 加 r14 修订

## 验证记录（2026-11-24，build-2.4.10 / r14 字段类型改英文类型名）

- `gen_r9_tpl.py` 的 FLD_SAMPLES 类型由中文枚举改英文（字符→varchar / 数值→int / 日期→date / 日期时间→datetime / 金额→decimal），HOWTO 类型建议与长度口径同步；六库模板 **6/6 重生成**（双工作表结构不变），按 `<row>` 分组抽检法人库 sheet2 类型列 `varchar / decimal / date` 确认写入
- **同源 http harness 25 项断言全绿**：D1 默认页/导航/section 保留（4 项）、T1 CSV fixture 3 行 1 有效 2 异常 2 跳过 + 「未含字段明细」提示 + 确认启用、T2 提交写入 st/start/items、T3 真实法人模板目录 24 行 + 字段 11 行全跳过且禁用确认 + **buildTag build-2.4.10**、T4 坏表头 CSV 失败、T7 字段坏表头 xlsx 文件级失败、T6 字段 fixture 5 行（2 有效 / 2 异常 / 1 跳过，英文类型 varchar/int）、错误原因（重复/长度非数字/所属目录未登记）、导入前预览双区段、按钮「目录 1 行 · 字段 2 条」、提交后 items=['字段A','字段F'] 去重合并、状态含「字段登记 2 条」、T5 抽屉数据时间范围 + 字段 chips、D2 LIB_ICONS 6 / DATA_TABLES 72 / 全量弹窗
- `node verify-rules.js`：**13/13 PASS**（R-11 升 build-2.4.10；R-13 追加英文类型断言——手写 xlsx sheet 内容 deflate 压缩，按 zip 中央目录 + 本地头 `inflateRawSync` 解出 sheet2.xml 后校验，每库含 varchar、六库合并覆盖 varchar/int/decimal/date/datetime）；`index.html` 与 `prototype-prd.html` 内联 JS `node --check` 通过
- **排查记录**：① 抽检按「全文档每 6 个 `<t>` 取 1」取列错位误判类型未写入（按 `<row>` 分组重抽排除）；② verify-rules 单次 R-03 FAIL 为无头 Chrome 渲染时序抖动（KPI 计数动画未完成即 dump-dom，复跑两次均 13/13）→ 渲染环节加最多 3 次重试根治，连续 5 次复跑 13/13；③ R-13 初版英文断言直接搜 xlsx 二进制明文失败（sheet 内容压缩），改 zip 解压后校验；④ 各库示例字段类型集合不同（仅人口库含 datetime），断言按「每库 varchar + 六库合并覆盖全枚举」设计
- 截图目检：`n4r27_r14_libraries.png`（默认页库资源门户、导航无总览、六库图标齐全）、`n4r28_r14_import_fields.png`（导入弹窗 build-2.4.10、字段明细预览 5 行显示 varchar / int 英文类型、异常行标红原因完整）
- 临时 harness / fixture / shot 页 / 8899 服务全部清理

## PRD v1.7.2 关联（r15，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.7.2：§0 版本绑定（PRD v1.7.2 ↔ build-2.4.11）；§5 ③ 列清单改 9 列（去掉主要字段 1–3）、写入规则改为「items 仅由「字段明细」sheet 合并」；§5.3 去重口径去主要字段来源；§6 文件级错误文案修为「数据目录 9 列 + 可选字段明细 6 列双工作表」；§8 增加 v1.7.2 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.2：§19.3 模板与写入规则改 9 列口径，**新增 §25 变更记录**；`03-prd-功能清单.md`（F-046/F-047 文案）、`03-prd-preview.html`（v1.7.2 / 2.4.11 + R-11/R-12/R-13 行）、`project-spec.md`（v1.7.2 ↔ build-2.4.11、R-13 修订）同步
- 对照页 `prototype-prd.html`：页脚 v1.7.2 / build-2.4.11；P4 F-046 / scene / mod.src / stat 全量改 9 列口径；RULES R-11 升 2.4.11、R-12/R-13 加 r15 修订

## 验证记录（2026-11-25，build-2.4.11 / r15 「数据目录」去主要字段 1–3）

- `gen_r9_tpl.py` 的 CAT_HDR 12→9 列、六库示例行去掉 3 个主要字段值、HOWTO 删除主要字段条款、列宽 12→9 项；六库模板 **6/6 重生成**，抽检 sheet1 表头 9 列、无「主要字段」字样；sheet2 6 列与英文类型不变
- **同源 http harness 26 项断言全绿**：D1 默认页/导航/section 保留（4 项）、T1 9 列 CSV fixture（3 行 1 有效 2 异常 2 跳过 + 未含字段明细提示 + 确认启用）、**T2 CSV 导入后 items=[]（主要字段不再写入）、st/start 正确**、T3 真实法人 9 列模板目录 23 行 + 字段 11 行全跳过且禁用确认 + **模板弹窗 9 列文案且无「主要字段」+ buildTag build-2.4.11**、T4 坏表头 CSV 失败、T7 字段坏表头 xlsx 文件级失败、T6 字段 fixture 5 行（2 有效 / 2 异常 / 1 跳过，varchar/int）、导入前预览双区段、按钮「目录 1 行 · 字段 2 条」、提交后 items=['字段A','字段F'] 合并正确、状态含「字段登记 2 条」、T5 抽屉数据时间范围 + 字段 chips、D2 LIB_ICONS 6 / DATA_TABLES 72 / 全量弹窗
- `node verify-rules.js`：**13/13 PASS**（R-11 升 build-2.4.11；R-13 修订 9 列口径并断言 `idx['主要字段1']` / `f1:get(map.f1)` / `items:[r.f1` 已移除；sheet2 英文类型解压断言保留）；`index.html` 与 `prototype-prd.html` 内联 JS `node --check` 通过；`dump_pages.py` 重抓 10 页后 `verify.py` **TOTAL FAIL: 0**
- 截图目检：`n4r29_r15_libraries.png`（默认页库资源门户、导航无总览、六库图标齐全）、`n4r30_r15_import_fields.png`（导入弹窗 build-2.4.11、目录 + 字段明细双区段预览、字段类型 varchar / int、异常行标红原因完整）
- 临时 harness / fixture / shot 页 / 8899 服务全部清理

## PRD v1.7.3 关联（r16，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.7.3：§0 版本绑定（PRD v1.7.3 ↔ build-2.4.12）；§5 ③ 模板 9 列全部必填 / 字段明细 5 列必填 + 全要素必填条款、④ 写入规则（9 项逐项校验、`last` 入库、精确到个位、三视图即时刷新）；§5.3 字段类型/长度必填；**新增 §5.4 全要素必填与展示数据映射六要素**；§6 新增全要素缺失行级与汇总级文案；§7 P5/P8 口径；§8 增加 v1.7.3 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.3：§19.3 全要素必填与展示映射口径，**新增 §26 变更记录**；`03-prd-功能清单.md`（F-046/F-047/F-050）、`03-prd-preview.html`（v1.7.3 / 2.4.12 + R-11/R-12/R-13 行）、`project-spec.md`（v1.7.3 ↔ build-2.4.12、R-13 r16 修订）同步
- 对照页 `prototype-prd.html`：页脚 v1.7.3 / build-2.4.12；P4 头部 / scene / funcs / accept / mod / map 全量改全要素必填与展示映射口径（新增单位列表 / 更新机制两条元素映射）；P5 F-020 与 accept 补更新机制合并；RULES R-11 升 2.4.12、R-12/R-13 加 r16 修订
- `verify-rules.js`：R-11 升 build-2.4.12 / PRD v1.7.3；R-13 追加 9 项全要素必填源码断言、5 项展示映射源码断言（`function impRowsOf` / `function allUnits` / `impRowsOf(u.n)` / `imp=!!d.imported` / `upRows`）与六库模板 9 列 / 5 列全星标表头解压断言，保留 zip inflate sheet2 英文类型断言与最多 3 次渲染重试

## 验证记录（2026-11-25，build-2.4.12 / r16 全要素必填 + 展示映射）

- `gen_r9_tpl.py` 的 CAT_HDR 9 列全部标 \*、FLD_HDR 字段类型*/字段长度* 标 \*、HOWTO 新增全要素必填条款与必填说明、导入规则条款改「全部要素校验通过方可导入 + 导入成功后大屏基于完整数据展示接入与治理情况」；六库模板 **6/6 重生成**
- **同源 http harness 41 项断言全绿**：D1 默认页/导航/section 保留（4 项）、T1 全星标 9 列 CSV fixture（3 行 1 有效 2 异常 2 跳过 + 未含字段明细提示）、**T8 重复行「目录在文件内重复」+ 缺失行「缺数据开始时间|缺数据截止时间|缺最后更新日期」逐项提示且预览标红**、T2 有效行入库含 `last='2026-01-02'` 且异常行 `测试目录B` 不入库、T3 真实法人模板目录 23 行 + 字段 11 行全跳过且模板弹窗「9 列全部必填 / 阻止导入」、buildTag build-2.4.12、T4 坏表头 CSV 失败、T7 字段坏表头 xlsx 文件级失败、T6 字段 fixture 5 行（2 有效 / 3 异常 / 1 跳过，标红 `缺字段长度|字段在文件内重复` / `字段长度非数字` / `所属目录未登记或为异常行`）、提交后 items=['字段A','字段F']、T5 抽屉数据时间范围 / chips / 最后更新 / **无 undefined** / 「待治理登记」、**T9 `allUnits().length>UNITS.length` / `impRowsOf('省测试委').length=2` / 单位卡片「含导入」/ 目录表「测试目录X + 导入」/ 统计含导入 / accTitle 省测试委**、**T10 导入省医保局完整目录后 `#upCnt='3 条目录'`（快照 2 + 导入 1）、`#updateBody` 含「医保结算清单目录（导入）」**、D2 LIB_ICONS 6 / DATA_TABLES 72 / 全量弹窗
- `node verify-rules.js`：**13/13 PASS**；`index.html` / `prototype-prd.html` 内联 JS 与 `verify-rules.js` 均 `node --check` 通过；`verify.py` **TOTAL FAIL: 0**
- 截图目检：`n4r31_r16_libraries.png`（默认页六库门户、无 undefined）、`n4r32_r16_import_fields.png`（导入弹窗 build-2.4.12、全要素校验异常行标红「缺字段长度 / 字段在文件内重复」等）、`n4r33_r16_access_merged.png`（数据接入页省测试委「含导入 1」、目录表「测试目录X 导入」、统计含导入、数据量构成标注）、`n4r34_r16_update_merged.png`（治理-更新机制「3 条目录」含导入目录、频率/最后更新/状态完整）
- **已知边界**：治理规则 117 与治理成果 452/7/851/45 仍为快照口径（R-05/R-07），导入数据驱动数据接入台账 / 单位接入视图 / 目录治理下钻 / 更新机制，不改动规则与成果统计；导入仅内存态，刷新还原快照
- 临时 harness / fixture / shot 页 / 8899 服务全部清理


## PRD v1.7.4 关联（r17，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.7.4：§0 版本绑定（PRD v1.7.4 ↔ build-2.4.13）；§5 ③ 表头完整条款；§5.4 功能描述 / 统计规则 / 异常空值补表头级口径（`CAT_COLS` / `FLD_COLS` 前置校验、缺列文件级阻止）；§6 新增 2 行文件级表头缺列错误文案；§8 新增 v1.7.4 变更摘要（含 zip 旧包顺带修复）
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.4：§19.3 表头级全要素条款 + 表头级前置校验写入规则 + 错误提示规则补表头缺列，**新增 §27 变更记录**；`03-prd-功能清单.md`（F-046/F-047/F-050 补表头级）、`03-prd-preview.html`（v1.7.4 / 2.4.13 + F-046/F-047/F-050 + R-11/R-12/R-13 行）、`project-spec.md`（v1.7.4 ↔ build-2.4.13、R-13 r17 修订）同步
- 对照页 `prototype-prd.html`：页脚 v1.7.4 / build-2.4.13；P4 scene / funcs / accept / exception / mod 补表头级全要素；RULES R-11 升 2.4.13、R-12/R-13 加 r17 修订
- `verify-rules.js`：R-11 升 build-2.4.13 / PRD v1.7.4；R-13 name 追加「表头级全要素（PRD v1.7.4）」并新增 `CAT_COLS` / `FLD_COLS` 与两条文件级错误文案源码断言

## 验证记录（2026-11-25，build-2.4.13 / r17 表头级全要素）

- `node verify-rules.js` **13/13 PASS**（R-11 升 build-2.4.13；R-13 name 加表头级全要素 + 4 条新源码断言；r16 必填 / 展示映射 / 模板解压断言全保留）
- **同源 http harness 37 项断言全绿**：H1 全星标表头文件正常解析（目录 3 行 1 有效 + 字段区段）、**H2 缺「最后更新日期*」列文件级阻止（错误提示含缺失列名「表头缺少「最后更新日期*」列」、导入状态置空、确认按钮禁用）**、H3 缺「记录条数*」列提示（列出全部缺失列）、**H4 字段明细缺「字段长度*」列文件级阻止**；T1–T10/D2 全回归（r16 行级校验、展示映射 impRowsOf/allUnits、更新机制 #upCnt、模板弹窗全跳过均不受影响）
- fixture 新增 `_r13_fixture_misslen.xlsx`（字段明细表头仅 4 列、无「字段长度*」）
- 截图目检：`n4r35_r17_import_header_miss.png`（导入弹窗表头缺列红字提示、列出缺失列名）、`n4r36_r17_tpl_modal.png`（模板弹窗填写说明含表头完整条款）
- `node --check` 通过；`verify.py` TOTAL FAIL: 0


## PRD v1.7.5 关联（r18，位于上两级 `output/基础库专题库大屏/`）

- `03-prd.md` 升 v1.7.5：§0 版本绑定（PRD v1.7.5 ↔ build-2.4.14）；§5 ③ 模板 14 列与 5 新列口径、④ 写入规则（按填报值登记接入状态，req/agreed/src/gov 入库，填「—」显示待治理登记占位）；§5.4 功能描述 / 统计规则（CAT_COLS 14 列、行级 14 项）/ 异常空值；§6 文件级 14 列文案 + 行级 5 项缺失 + 接入状态枚举 + 治理表名「—」展示级；§7 P8；§8 新增 v1.7.5 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.5：§19.3 模板 14 列 / 下发定位 / 写入规则 / 错误提示规则，**新增 §28 变更记录**；`03-prd-功能清单.md`（F-046/F-047 14 列）、`03-prd-preview.html`（v1.7.5 / 2.4.14 + F/R 行）、`project-spec.md`（v1.7.5 ↔ build-2.4.14、R-13 r18 修订）同步
- 对照页 `prototype-prd.html`：头部注释 / 页脚 v1.7.5 / build-2.4.14；P4 prd / scene / funcs / accept / exception / mod 补 14 列与新要素展示；RULES R-11 升 2.4.14、R-12/R-13 加 r18
- `verify-rules.js`：R-11 升 build-2.4.14 / PRD v1.7.5；R-13 追加 5 新列映射、5 项必填、`IMP_ST` 枚举、`agreed:c.agreed` 与六库模板 14 列全星标表头解压断言（保留 sheet2 英文类型断言与最多 3 次渲染重试）

## 验证记录（2026-11-25，build-2.4.14 / r18 模板 14 列对齐原型展示要素）

- `node verify-rules.js` **13/13 PASS**；六库模板 14 列全星标表头解压校验 6/6 + `导入模板.zip` 6/6 重打包
- **同源 http harness 36 项断言全绿**：H1 14 列 fixture（3 行 1 有效 2 有效 1 异常：缺接入状态、`gov=—` 合法）、T1 req/agreed/src/gov/st 入库与 items 合并、T2 抽屉真实源表/治理表/约定时间/需求字段且无「待治理登记」、T3 数据表派生 2 张（源表+治理表、编码「—」）、T4 `gov=—` 派生 1 张并显示占位、H2 缺「物理表/源表名*」文件级阻止（提示 14 列、impState=null、按钮禁用）、H3 缺「约定更新时间*」、H5 模板弹窗 14 列文案、T5 更新机制 agreed 与 upCnt、T6 新单位台账与接入状态列、D1 DATA_TABLES 快照 72 不变
- fixture：`_r18_fixture_ok.xlsx`（14 列 3 目录行 + 2 字段行）/ `_r18_fixture_miss_src.xlsx` / `_r18_fixture_miss_agreed.xlsx`
- 截图目检：`n4r37_r18_drawer_full.png`（导入目录抽屉全要素：源表 `ods_rk_cs_a1b2c3d4`、治理表 `dwd_rk_cs_xx`、约定更新时间「每日2点」、需求字段 6 项）、`n4r38_r18_tpl_modal.png`（模板弹窗 14 列文案 + build-2.4.14）
- `node --check` 通过；`verify.py` TOTAL FAIL: 0


## PRD v1.7.6 关联（r19，位于上两级 `output/基础库专题库大屏/`）

- **需求转向（用户指令 2026-11-25）**：「不要管之前的需求，现在只是做模板，是为了有些单位无法提供数据，只提供各项指标数值，用于省里做展示用」；Gate 确认：① 模板结构 = 保留目录表 + 加指标表（三工作表）；② 模板份数 = 一个通用模板（六库合一）；③ 原型 = 同步适配（导入指标数值后大屏按填报值展示，厅局填什么就展示什么）。
- `03-prd.md` 升 v1.7.6：§0 版本绑定（PRD v1.7.6 ↔ build-2.4.15）；§6 新增「指标数值」7 行错误提示规则（文件级表头缺列 31 列 / 仅有指标 sheet 跳过目录解析 / 行级库名称与数值 / 示例行与未填报预填行跳过 / 汇总级与结果级指标段）；§7 表后插入 v1.7.6 展示映射修订注（P2/P3/P6/P7 按填报值替换、列表型明细保持快照、R-05/R-07 边界待 Gate 确认）；§8 新增 v1.7.6 变更摘要
- 权威 `PRD-基础库专题库数据地图.md` 升 v1.7.6：§19.3 新增「v1.7.6 通用版模板与指标数值导入」bullet（31 列明细 + 展示替换范围），**新增 §29 变更记录**；`03-prd-功能清单.md`（F-046/F-047 通用版与指标口径）、`03-prd-preview.html`（v1.7.6 / 2.4.15 + F/R 行）、`project-spec.md`（v1.7.6 ↔ build-2.4.15、R-12 通用版模板 / R-13 r19 修订）同步
- 对照页 `prototype-prd.html`：头部注释 / 页脚 v1.7.6 / build-2.4.15；P4 prd / scene / funcs（F-046/F-047 重写）/ input / output / exception / accept / mod（src/stat/upd 补指标与五视图）；RULES R-11 升 2.4.15、R-12/R-13 加 r19
- `gen_r9_tpl.py` 整体重写（通用版）：输出单文件 `templates/导入模板-通用版.xlsx`（三工作表）+ zip 重打包；`gen_r19_fixtures.py`（指标 fixture 3 件：ok / 数值异常 / 表头缺列）与 `gen_r18_fixtures.py`（目录回归）保留可复现
- `verify-rules.js`：R-11 升 build-2.4.15 / PRD v1.7.6；R-12「六库模板」→「通用版模板」；R-13 name 删 F-051（功能点保持 43 条，r19 作为 F-046/F-047 修订）并追加指标解析与展示替换源码断言 + 通用版模板解压断言

## 验证记录（2026-11-25，build-2.4.15 / r19 通用版模板 + 指标数值驱动展示）

- **r19 微调（用户指令「覆盖范围，一类一行」；二次纠正后定稿）**：通用版模板「指标数值」表覆盖范围改为**物理行拆分**——每个覆盖类别单独占一个表格行、D 列每格只放一个类别（首版误做「单元格内换行堆叠」，WPS 中因行高未撑开挤成一坨，用户截图指正后改为拆行）；六库按类别展开为 21 行（人口 5 / 法人 3 / 信用 4 / 地理 4 / 婚姻 2 / 死亡 3），识别要素（库名称/库类型/牵头单位）每行重复，示例行同样一类一行且仅首行带权威数值；去掉 wrapText 样式（不再需要单元格内换行）。**数值填写规则**：库级指标数值只需在本库任意一行（建议首行）填写一次，其余类别行数值列留空——导入按库名称匹配、`filled===0` 行自动跳过，不会重复计数。HOWTO 同步写明「一类一行、D 列每格一个类别、数值只填一次」；`gen_r9_tpl.py` 重生成 + zip 重打包（1 member，testzip 通过）。**verify-rules.js R-13 新增断言**：D 列文本单元格 ≥22 个、每格不含顿号/逗号/换行、8 类代表类别均独立成格（防止回退）。**复验**：verify-rules **13/13 PASS**；新建 r20 端到端 harness（按「一类一行」模板填写的 fixture，经 8899 HTTP + 无头浏览器真实走导入）**19/19 全绿**——有效指标行仅 1 行（人口库首行，27 项数值，`ok=true`）、其余 25 行静默跳过、`IMP_LIB_SUM` 只写入 1 库、`pop.libRecords=999999999`、P3 KPI 显示 999,999,999、回执「指标导入 1 库」。原型 **零改动**

- `node verify-rules.js` **13/13 PASS**；通用版模板解压断言（1 member 含「通用版」、sheet1 31 列星标、sheet2 14 列星标、sheet3 5 必填星标与英文类型、「按库名称匹配」）
- **同源 http harness 44 项断言全绿**：T1 指标映射 4（`impMapIndHeader` 31 列 / 库名称 / 健康度 / 已发布服务数）；T2 解析入库 9（ok fixture：6 预填行 5 跳过 + pop 行 27 项指标全部入库 `IMP_LIB_SUM.pop`）；T3 展示替换 18（P2 库卡应建目录数 60、P3 六 KPI 999,999,999/15/2,000+1,800/200+150+2,100/200+150+50+20·单位填报/1,000/200,000,000/6、P3 四模块 15·77·2,000、30·3·12、150·50·20、500·9·900·50、1,000·200,000,000·9·2、P6 五 KPI 500/9/900/50/15、P7 四 KPI 1,000/200,000,000/9/2）；T4 数值异常 3（`库接入数据量=abc` 行级标红阻止）；T5 表头缺列 2（缺「已发布服务数*」文件级阻止 + 提示「全部 31 列要素」）；T6 目录回归 6（r18 目录 fixture 导入正常且「指标保持不被覆盖」、接入状态 badge 按填报值展示）；D 系列回归通过
- fixture：`gen_r19_fixtures.py` → `_r19_fixture_ind_ok.xlsx`（31 列 + 示例行 + 6 预填行，pop 全填）/ `_r19_fixture_ind_bad.xlsx` / `_r19_fixture_ind_hdr.xlsx`；`gen_r18_fixtures.py` → `_r18_fixture_ok.xlsx`（目录回归）
- 截图目检：`n4r39_r19_p3_before.png`（快照态：433,120,247 / 12 / 1,023 / 117 / 746 / 125,740,861 + 四模块快照值）、`n4r40_r19_p3_after.png`（导入后全部填报值替换正确）、`n4r41_r19_tpl_modal.png`（通用版单链接 + build-2.4.15 + 三工作表文案）
- `node --check` 通过；`verify.py` TOTAL FAIL: 0（8 个主页面 DOM 已按 build-2.4.15 重新 dump）
- **r19 微调二（用户指令「示例保留人口基础库就可以，其他的删掉」）**：模板示例仅留人口库一组（数据目录 3 条 + 字段明细 13 条，补「年龄 int」「登记体重 decimal」保住 varchar/int/decimal/date/datetime 五类型示范），其余五库示例删除；`verify-rules.js` R-13 增防回退断言（s2 不含其余五库名称、s2 恰含 3 条「（示例）」目录且均为人口库目录）；复验：解压校验（s1 一类一行 65 行结构不变、s2 仅 3 条人口示例、s3 13 条字段类型全枚举）+ verify-rules **13/13** + 端到端 harness（8899 同源 + headless Chrome，模板自身导入：目录/字段/指标有效行均 0、自动跳过 112 行、无异常行、`IMP_LIB_SUM` 不被污染）；原型零改动
- **已知边界**：规则列表 / 场景列表 / TOP5 接口明细等列表型明细保持快照；R-05/R-07 边界修订待 Gate 确认；导入仅内存态；`DATA_TABLES` 全量弹窗仍为快照 72 张

## PRD v1.8.0 关联（N4 r20 大迭代，2026-11-25）

**用户指令四项**：① 数据接入模块去掉字段结构预览/数据量构成模块、数据目录 20 条分页、目录详情去掉物理表/源表、治理表、数据表 Tab；② 数据治理规则列表细化到字段；③ PRD 完整更新（原则「所有数据来源都是数据表的导入」）；④ 模板细化为 4 指标 sheet + 三行结构 + 信用库示例（Gate 确认：4 指标 + 字段明细共 5 sheet、覆盖范围一类一行、成果/场景全局一行、填报值替换未填保持快照）。

- `gen_r9_tpl.py` 完全重写：五工作表（数据接入 8 列全 \* / 数据治理 6 列全 \* / 治理成果 4 列 / 场景服务 4 列 / 字段明细 6 列前 5 \*）+ 统一三行结构（说明行 / 表头 s=1 / 数据行）+ 信用库示例；模板重生成 + zip 重打包
- `index.html` 升 build-2.4.16：accExtra 移除、DIR_PAGESZ 分页、抽屉两 Tab、impRuleSec 字段级规则区块、impOnFile 五 sheet 解析全量重写、impCommit 新提交逻辑、P3/P6/P7 per-key fallback、全局声明前移修 TDZ
- 文档链同步：03-prd.md v1.8.0（§0/§5/§5.1/§5.3/§5.4/§6/§7/§8）、权威 PRD §19.3 + 新增 §30、功能清单 F-046/F-047/F-016/F-019/F-022/F-027/F-049/F-050、preview、对照页、project-spec、本文件、state G23

### r20 验证记录

- `node --check` 通过
- `node verify-rules.js` **13/13 PASS**（R-11 build-2.4.16 / PRD v1.8.0；R-13 全量重写断言见上表 verify-rules.js 行）
- **同源端到端 harness 18 项断言全绿**（8899 同源 + headless Chrome dump-dom）：
  - T1 模板自身导入：36 行全部静默跳过（示例行统一规则）、无异常行、`IMP_LIB_SUM`/`IMP_ACH`/`IMP_SCENE` 不被污染
  - T2 真实数值 fixture（`gen_r20_fixture_v2.py` 保留复现）：六库接入指标入库（credit 应建目录数=99）、5 条字段级规则 XY-R101–R105 入 `IMP_GOV_RULES` 并渲染于治理页区块、治理成果 888/777/66/55 → P6 四 KPI 替换、场景服务 999/8888888/7/9 → P7 四 KPI 替换、字段明细 2 条合并至「企业职工基本养老保险参保信息|省人力资源社会保障厅」items、P2 信用库应建目录 13→99、P3 KPI data-to=432656920,12,1023,117,746,125740861（供数单位 12 / 治理规则 117 / 订阅 746 / TOP5 125,740,861 保持快照）
  - T4 分页：注入 27 条目录 → 2 页（每页 20 条）、翻页正确、单位切换重置第 1 页
  - T5 抽屉：两 Tab（目录信息 / 已接入字段 N）、物理表/源表行、治理表行、数据表 Tab 均不存在
- 临时 harness/fixture/结果文件已清理；8899 服务已停止
- **已知边界**：规则台账 117 / 场景列表 / TOP5 接口明细保持快照；治理成果/场景服务涉及供数单位的口径恒快照；导入仅内存态；`DATA_TABLES` 全量弹窗仍为快照口径；R-05/R-07 边界修订待 Gate 确认

## PRD v1.8.1 关联（N4 r21，2026-11-26）

**用户指令五项**：① 各模块明细展示区增加轮播能力；② 大屏不直接展示导入模板/导入入口，改空白区 3 连击隐藏入口；③ 数据治理页统计总数置顶/明细在下、移除「更新机制」Tab；④ 单位成果填报删除恒空「文档 —」+ 左侧板块丰富；⑤ 场景服务不展示「规划场景」、场景服务并入治理成果页、模板「治理成果」「场景服务」两 sheet 合并。

- `index.html` 升 build-2.4.17：`startCarousel`/`refreshCarousels`（caroTimers Map、溢出判定、行高步进、悬停暂停、隐藏容器跳过）+ 6 容器 `data-caro`（分页区不轮播）；`hiddenEntry` 三连击隐藏入口（删顶栏 `#btnTpl`/`#btnImport` 与 P2 内联按钮，2s 窗口、交互元素清零）；治理页 govSummary 置顶 + 「更新机制」Tab 移除；成果填报去「· 文档 —」；P3 规划场景移除；P7 删除、P6 合并「治理成果 · 场景服务」；**修复 r20 残留 `scOk is not defined`**（`hasValid=aOk||gOk||ahOk||fOk`）
- 模板重构为**四工作表通用版 v1.8.1**：「数据接入」8 列 /「数据治理」6 列 /「治理成果与场景服务」8 列全局一行（前 4 成果 + 后 4 场景，示例 452/851/45/7/746/125,740,861/5/8（示例））/「字段明细」；zip 重打包
- 文档链同步：03-prd.md v1.8.1（功能点 45，F-051/F-052 新增）、权威 PRD v1.8.1 + §31、功能清单 45 条、preview、对照页（PAGES 8 条，P7 删除）、project-spec、本文件、state G24

### r21 验证记录

- `node --check` 通过；`node verify-rules.js` **13/13 PASS**（R-11 build-2.4.17 / PRD v1.8.1；R-12 隐藏入口断言；R-13 全量重写——govSummary 置顶 / 无 updateView / 四 sheet S() / `parseGlobal('治理成果与场景服务'` / hasAch||hasScn / `const gvA=` / 无「· 文档 —」/ 轮播函数与 data-caro / 模板四 sheet 解压断言；模板目录过滤器排除 `_` 前缀 fixture）
- **同源端到端 harness 18 项 ALL-PASS**（`_r21_harness.html` 保留复现，8899 同源 + headless Chrome dump-dom）：
  - T1a 三连击开启导入浮板 / T1b 再次三连击收起 / T1c 浮板按钮点击不触发清零（按钮点击后等 2s 窗口过期）
  - T2a 无 page-scenes / T2b 导航含合并页「治理成果 · 场景服务」/ T2c 无更新机制 Tab / T2d govSummary 置顶
  - T3 原模板导入全跳过（示例行规则），**顺带揪出 r20 残留 `scOk is not defined` 真 bug**（被 impCommit 完成文案掩盖，仅原模板路径暴露）
  - T4a-g fixture（`_r21_fixture.xlsx`，`_mk_fixture.py` 生成保留复现）：impGo 可用 / svcMon 210,000,000 / 成果 4 值 / 场景 830+6 / 无规划场景 KPI / 无「文档 —」/ 左侧板块丰富
  - T5a-b 轮播函数定义 + 6 个 data-caro 容器
- **已知边界**：导入仅内存态；规则台账 117 / TOP5 接口明细等列表型明细保持快照；分页区（P4 目录清单 / P8 全部已接入数据）不轮播

## PRD v2.0.0 关联（N6 r22，2026-11-26）

**用户指令两项**：① 资源清单去掉；② PRD 很乱看不懂、需交付研发开发——重新梳理为研发交付版 PRD，仅保留目前原型对应的需求，调整优化的内容不体现。

- `index.html` 升 build-2.4.18：**P8 资源清单（page-catalog）整页移除**——导航「资源清单」按钮、`#page-catalog` section、`#catTabs` 相关 CSS、catalog JS 区块（curLib/catPage/PAGE_SIZE/ledgerRows/impTagHtml/catRows/catFiltered/drawRing3D/renderCatTabs/renderCat/事件绑定/gotoCatalog）、`window.gotoCatalog`、PAGE_META `'page-catalog'` 路由项、TOUR 巡播条目、库抽屉「前往资源清单 →」按钮全部删除；**LEDGER_CATS 数据保留**（P2 库卡/P3/导入链路仍用）
- **03-prd.md 全量重写为研发交付版 v2.0.0 → v2.0.1**（Gate 修改意见「太复杂、模块太多；只保留功能点和业务规则」→ 重构为两部分：功能点按页面分组 34 条 + 业务规则 R-01–R-13 逐条写清规则与判定）：仅保留当前原型对应需求（§1 概述 / §2 全局口径 / §3 页面清单与导航（5 页） / §4 页面需求 / §5 Excel 导入 / §6 通用交互 / §7 技术与非功能 / §8 验收标准 D-01–D-11），不含任何历史调整与修订记录；功能点 34 条（当前生效）；功能清单同步重写（34 条，移除存档与 P8/P9/P10 条目）
- 文档链同步：verify-rules.js（R-01 改库卡双口径断言、R-02 改「待补充」断言、R-11 升 2.4.18、头注 r22）、prototype-prd.html（PAGES 8→7、P8 条目移除、页脚 PRD v2.0.0/2.4.18、data-i 5/6）、03-prd-preview.html（v2.0.0/2.4.18、34 条、F-027/F-030 节选行移除）、project-spec.md（版本绑定/页面编号表 P8 行/R-01/R-12/R-13）、本文件、state（G26）

### r22 对照页同步（v2.0.1 二次修订）

- **prototype-prd.html 右侧 PRD 面板重构**：用户截图反馈「PRD 这不没更新」——页脚版本虽已 v2.0.1，右侧逐页面板仍为旧「用户场景/输入输出/异常与边界/模块说明 v1.5.1 六要素/验收要点/元素映射」结构并引用 `PRD §7.x` 旧章节号。现改为与 03-prd.md 同构的**两节**：①「功能点 · 本页」（按 P2–P6/P9/P10 分组，内容与 PRD 第一部分一致）+「功能点 · 全站通用」（F-038–F-045/F-051）；②「业务规则 · 本页关联」（关联规则写清**规则 + 判定标准**）+ 折叠「全部业务规则 R-01–R-13」（13 条逐条规则与判定）。旧六要素/验收要点/元素映射/五态 Mock 区块全部移除；PAGES `prd` 字段与 map 内旧章节引用统一改为「03-prd.md 第一部分」
- 复验：node --check 通过；headless Chrome dump-dom 实测右侧面板仅含两节、无旧文案残留

### r22 验证记录

- `node --check` 通过（修复一次注释内 `cat*/` 提前闭合注释的语法错误）；残留引用检查通过（全部在注释内）
- `verify-rules.js` **13/13 PASS**：R-01 改断言库卡「应建目录/已录入明细/台账待补充」并列（原 P8 双口径统计随页删除）；R-02 改断言「待补充」口径（原「待导入」文案随 P8 移除）；R-11 升 build-2.4.18 / PRD v2.0.0
- **同源端到端 harness 22 项 ALL-PASS**（`_r21_harness.html` 增补 T6a-d）：T6a 无资源清单页 / T6b 主导航仅「库资源门户」/ T6c 界面无「资源清单」入口且 `window.gotoCatalog` 未定义 / T6d 打开非人口库库抽屉无「前往资源清单」按钮（调试要点：`openLib('pop')` 跳转人口库页而非抽屉，须用非 pop 库卡测试）
- **已知边界**：LEDGER_CATS 数据保留供 P2/P3/导入链路；隐藏导入入口（F-052）不依赖 P8，三连击入口在任何页面可用

## PRD v2.0.3 关联（N6 r23–r24，2026-11-26）

**r23 用户指令**：「这里库资源门户文字也去掉，上面已经没有 tab 了，有点多余，直接从页面进就可以了」——顶栏主导航最后一个按钮「库资源门户」移除（空 `#mainnav` 容器保留维持 topbar flex 布局），默认页即库资源门户；R-11 升 build-2.4.19 + 无 `data-page="libraries"` 结构性断言。

**r24 用户指令**：「导入模板还是不对，现在的数据接入 sheet 应该是数据总览，再增加一张数据接入 sheet。数据接入字段包含数据源单位、数据目录、字段数、数据量、更新频率、数据时间范围、最后更新时间」。

### r24 模板五工作表改造（build-2.4.20）

- **模板重新生成**（`导入模板.zip` 8,218 B 重打包 + `导入模板-通用版.xlsx` 覆盖修复原 WPS 坏版）：五工作表 = **数据总览**（原「数据接入」8 列改名）+ **数据接入**（目录级明细 7 列：数据源单位*/数据目录*/字段数*/数据量*/更新频率*（枚举 实时/每日/每周/每月/每季/每年/其他）/数据时间范围/最后更新时间，前 5 必填，2 行示例）+ 数据治理 + 治理成果与场景服务 + 字段明细；统一三行结构、示例带「（示例）」标记
- **index.html**：impOnFile 五 sheet 解析（`S('数据总览')` 定位改 + `impCats`/`impCatKeys` 目录级解析块：必填/数字/更新频率枚举/目录文件内去重校验）；字段明细 validKeys 扩展「数据接入」sheet 填报目录；impCommit 按「数据源单位+数据目录」写 LEDGER_CATS（已登记目录按填报值更新、新目录登记为导入目录 `imported` 驱动 P4 数据接入页/目录抽屉/单位卡）；回执与预览增「数据接入目录」段；下载模板弹窗/错误提示/导入弹窗脚注升五工作表文案；版本 4 处升 build-2.4.20 + changelog
- **fixture**：`_r21_fixture.xlsx`（T4 五工作表版）、`_sharedstrings_fixture.xlsx`（T7 145 strings）、`_r24_fixture.xlsx`（T8：仅「数据接入」sheet 2 行正式值——更新已登记目录失业保险参保信息 + 新增省法院失信被执行人名单）重生成

### r24 验证记录

- `verify-rules.js` **13/13 PASS**：R-11 升 build-2.4.20 / PRD v2.0.3；R-12/R-13 升五工作表口径（impCats/impCatKeys/更新频率应为/LEDGER_CATS imported 断言 + 模板五 sheet 名序列与 7 列表头解压断言）
- **同源端到端 harness 26 项 ALL-PASS**（新增 T8a-d：T8a 目录解析「数据接入目录 2 行」/ T8b 确认导入可用 / T8c 回执「新增登记 1 · 更新 1」/ T8d P4 导入目录行「失信被执行人名单 + 导入标记 + 2,100,000 条」）
- **调试修复**：T8c/d 首跑 FAIL——impCommit 引用 impOnFile 局部的 `num` 函数（ReferenceError）→ impCommit 内补局部 `num` 定义后全绿
- **已知边界**：数据接入 sheet 导入的目录台账为内存态（刷新还原快照）；`DATA_TABLES` 全量弹窗仍为快照口径

## PRD v2.0.4 关联（N6 r25，2026-11-26）

**用户指令**：「库资源门户这个面包屑都要删除」（截图红框标注 P2 门户页与 P3 人口库详情页面包屑中的「库资源门户」项）。

### r25 面包屑「库资源门户」项移除（build-2.4.21）

- `index.html`：`PAGE_META` 5 个页面 crumb 首段全部删除——P2 门户页 crumb 置空、P3–P6 仅保留「人口基础库 / 当前页」层级；HTML 初始 #crumb 置空；`setPage` 增空值隐藏切换；顶栏主导航（r23 已空）与 #libTabs 页面内 Tab 不变；版本 4 处升 build-2.4.21 + changelog r25
- 判定口径：R-11 增结构性断言（无库资源门户 crumb / 空 crumb 隐藏 / P3 crumb 以「人口基础库」开头）

### r25 验证记录

- `verify-rules.js` **13/13 PASS**（R-11 升 build-2.4.21 / PRD v2.0.4；R-12/R-13 名称版本同步）
- **同源端到端 harness 29 项 ALL-PASS**：新增 T9a（P2 门户页 crumb 为空且隐藏）/ T9b（P3 crumb 含「人口基础库 / 数据总览」且无「库资源门户」）/ T9c（切 page-access 后 crumb 无「库资源门户」）
- **已知边界**：对照页右侧 PRD 面板页标题「库资源门户」为页面名（非面包屑），按用户指令未改动

## PRD v2.0.5 关联（N6 r26，2026-11-26）

**用户指令**：「导入模板我手动调整了，这个是最终版，帮我调整一下样式，现在不像是模板的样式，内容不要动。第一行的说明要换行，增加行高，不然不直观，还要一个个点开才能看清楚；第一行和第二行要做个区别，字体颜色、背景色等」——用户已手动编辑 `导入模板-通用版.xlsx`（WPS 另存版）并删除 `导入模板.zip`，以用户版内容为真源（内容零改动）。

### r26 导入模板用户最终版（build-2.4.22）

- **模板样式调整（XML 级注入，内容零改动）**：styles.xml 追加 font20（说明行灰字 5B6B85）/font21（表头白字加粗）+ fill33（说明行浅蓝灰 FFEFF4FB）/fill34（表头政务蓝 FF1677FF）+ border9（细边框 BFD3EA）+ cellXfs 1→3；五 sheet 统一——第 1 行说明行 `ht="80" customHeight="1"` + 自动换行 wrapText + 浅蓝灰底灰字（一屏直读完整说明，无需逐格点开），第 2 行表头蓝底白字加粗居中 + 细边框，`<pane ySplit="2">` 冻结前两行；说明行与表头视觉分层明显
- **模板内容恢复**：`导入模板.zip` 从用户最终版 xlsx 重打包（15 parts，用户删除旧 zip 后恢复）；用户内容变更以用户版为准：数据治理 sheet 首列「规则编号*」→「数据源单位*」、治理成果与场景服务 sheet 首列「流程节点数」→「数据源单位*」（示例 A3=省法院 / 851（示例）/45/7/746（示例）/125740861/5/8）、字段明细新增 库名称*/库类型* 两列（6→8 列，前 6 必填）、数据总览删掉 21 行预填只留 1 行信用库示例（一类一行口径不变）
- `index.html` 导入链路同步适配最终版列结构：①治理解析 hdrCheck 改 6 列新列名、`rec.dept`、IMP_GOV_RULES 首键 unit、去重改「同单位同字段的相同规则在文件内重复」、治理页明细列/抽屉（标题改「字段名（字段级规则）」）与 P5 静态表头同步「数据源单位」；②`parseGlobal` 支持 `key==='unit'` 文本列、合并 sheet 8 列新结构（首列数据源单位不进数值 KPI）、`ACH_KEYS` 去 govNode（P6 流程节点 KPI 保持快照 fallback）、成果预览/回执循环键含 unit；③字段明细 8 列（hdrCheck 必需列仍在即 PASS、多余列忽略）；④导入弹窗 imp-tip 文案同步列结构 + 模板样式说明；⑤版本 4 处升 build-2.4.22 + changelog r26

### r26 验证记录

- `verify-rules.js` **13/13 PASS**（R-11 升 build-2.4.22 / PRD v2.0.5；R-12/R-13 名称版本同步；R-13 模板断言适配最终版：治理/成果新表头、成果示例 851/746、字段明细 8 列含 库名称*/库类型*、数据总览 bTexts≥1；**新增样式断言**：styles.xml 含 wrapText="1" / FF1677FF / FFEFF4FB、sheet1 含 ht="80" + customHeight + `<pane `；源码断言：IMP_GOV_RULES.push({unit:r.dept、key==='unit'、同单位同字段去重文案）
- **fixture 重生成**：`_r21_fixture.xlsx` = 最终版模板复制 + 成果 sheet 第 3 行改正式值（A3=省法院保留 / B–H=930/52/9/830/210000000/6/12 数值单元格）；`_sharedstrings_fixture.xlsx` = 最终版模板拷贝（天然 sharedStrings 覆盖场景）；harness T4c 断言改 ['930','52','9']（去 520 流程节点）
- **同源端到端 harness 29 项 ALL-PASS**（T3 模板示例行跳过 / T4 成果拆分驱动 P6 / T7 sharedStrings 模板解析 / T8 目录台账 / T9 面包屑全绿）
- **已知边界**：成果 sheet「数据源单位」列出现后仍为「全平台汇总仅一行」口径（多行填报报错），如需按单位多行汇总需另行确认；P6「流程节点」KPI 不再由模板驱动（用户版已删除该列），保持快照

## PRD v2.0.6 关联（N6 r27，2026-11-26）

**用户指令**：「还是有问题 1、数据总览需要根据各单位填录的这些字段（截图 P3 六张 KPI 卡），最后进行汇总展示 2、基于现在的导入模板去调整」——经确认：①「数据总览」表头字段需调整（非仅改汇总逻辑）②选定方案 A「保留库维度」9 列汇总口径 ③检测到用户 17:02 手动改版模板（删「字段明细」sheet 五→四工作表、「数据接入」加「更新状态/已接入字段」、「治理成果与场景服务」加「场景名称」），确认**以用户手动版为准**（内容零改动，仅改「数据总览」表头）。

### r27 数据总览 9 列汇总口径（build-2.4.23）

- **模板改造（XML 级，仅 sheet1 + sharedStrings，其余 3 sheet 用户内容零改动、样式/pane/ht 全保留）**：「数据总览」9 列表头 = 数据源单位* / 覆盖范围* / 库名称* / 库类型* / 接入数据量*（条）/ 数据字段*（项）/ 治理规则*（条）/ 累计订阅次数*（次）/ 接口调用次数*（次）；说明行 9 条新文案（含「导入后按列求和，汇总展示为『XX』核心指标」「供数单位按本列去重计数汇总」「请勿重复填写同一笔数据」）；示例行 = 省法院/失信名单/社会信用基础库（示例）/基础库/210000000/612/117/746/125740861；sharedStrings 复用已有 si（文本相同即复用）+ 追加新增，count/uniqueCount 重算
- **index.html 导入链路**：①Sheet1 解析 9 列新表头 + ACC_VALS 五键（records/fields/rules/subs/calls）；②全局新增 `IMP_OVERVIEW`——impCommit 对有效行按列求和（ovSum）+ 数据源单位去重计数（ovUnits）+ 每列 has 标记 → `IMP_OVERVIEW={rows,units,...ovSum,has}`；③popKpisRows() 六卡重写：五项数值卡读 `gv(k,fb)`（has[k] 才替换，否则保持快照、未知≠0），副标「各单位填录汇总 · N 行按列求和」；供数单位卡 = 去重数 + 副标「数据源单位去重计数」；TOP5 卡 = calls 汇总值 + 副标「接口调用次数求和」；④IMP_LIB_SUM 保留按库名写入（新键不冲突，P2 库卡应建目录数 renderLibGrid / P3 renderPopMods libSrcTables 自然回退快照）；⑤Sheet2 可选列 `optCol` 读「更新状态」（ex.updStatus）与「已接入字段」（分号拆分合并目录 items，替代已删除的「字段明细」sheet）；⑥parseGlobal 新增「场景名称」可选文本列（`key==='sceneNames'`，缺列兼容旧 8 列文件）；⑦预览/回执表改 9 列新表头 + Σ 汇总行（五项求和 + 供数单位去重数）；⑧弹窗/imp-tip/错误文案改四工作表口径；⑨版本 4 处升 build-2.4.23 + changelog r27

### r27 验证记录

- `verify-rules.js` **13/13 PASS**（R-11 升 build-2.4.23 / PRD v2.0.6；R-12/R-13 升四工作表口径；R-13 模板断言重写：4 sheet 名序列、sheet1 9 列新表头 + 按列求和/去重计数/勿重复填写说明、sheet2 9 列含 更新状态/已接入字段、sheet4 9 列含 场景名称、删 sheet5 断言、样式断言保留；源码断言新增：IMP_OVERVIEW / if(accN)IMP_OVERVIEW= / ovUnits.size / key==='sceneNames' / const optCol= / itemsRaw / gv has 判断；imported 断言改 `imported:true});` + `catItems+=fldItems.length;catNew++`）
- **fixture 重生成**：`_r21_fixture.xlsx` = 新模板复制 + sheet1 示例行替换为 3 行有效汇总数据（省法院×2 + 省发改委×1 → 求和 6,000,000/600/100/800/18,000,000、供数单位去重 2 家）+ sheet4 第 3 行正式值（930/52/9/830/210000000/6/12 + 场景名称文本，inlineStr 文本 + 数值单元格混排）；`_sharedstrings_fixture.xlsx` = 新模板拷贝（sharedStrings 覆盖场景）
- **同源端到端 harness 33 项 ALL-PASS**：新增 T10a（P3 六卡 data-to = ['6000000','2','600','100','800','18000000']）/ T10b（六卡副标含「各单位填录汇总」×6 +「按列求和」×4 +「接口调用次数求和」+「数据源单位去重计数」）/ T10c（副标含「3 行按列求和」）
- **已知边界**：①新 9 列表头无「应建目录数/接入源表数」列 → P2 库卡应建目录数与 P3 模块统计（接入源表）导入后保持快照（IMP_LIB_SUM 仅记录 libName/libType/libUnit/libScope + 五项新数值键，libCatalogs/libSrcTables 为空自然回退）②「数据总览」为全表按列汇总（跨库跨单位求和），不再按单库替换库级指标 ③「字段明细」sheet 已删除，字段登记由「数据接入」sheet「已接入字段」列（分号分隔）承接

## PRD v2.0.7 关联（N6 r28，2026-11-26）

**用户指令**（附两张截图）：「@image#1 这里也没有覆盖到（P6 治理成果页底部红框：场景服务·接口调用 TOP5 / 调用结构占比 / 服务化路径）@image#2 两边怎么还有留白的（对照页 iframe 中大屏左右两侧浅灰留白）」——经 AskUserQuestion 确认：①红框区域 = **「导入模板没有体现这里填录」**（TOP5 明细无填录处，需补模板字段并让导入驱动三块展示）②留白 = 选定**「拉伸铺满」**（宽高分别缩放完全铺满，接受轻微比例变形）。

### r28 TOP5 明细填录列 + 拉伸铺满（build-2.4.24）

- **模板改造（XML 级，仅 sheet4 + sharedStrings，其余 3 sheet 与全部样式零改动）**：「治理成果与场景服务」sheet 末尾新增第 10 列**「TOP5 接口调用明细」**（选填文本列，格式「接口或场景名称:调用次数（次）」，多项之间用分号分隔，与「接口调用次数」列口径一致；说明行 J1 注明驱动三块展示与未填保持快照）；dimension A1:I3→A1:J3、cols 加 J 列宽（26）、row spans 1:10、sharedStrings 追加 3 个 si（count 115→118 / uniqueCount 101→104）；xlsx 与 zip 同步
- **index.html 导入链路**：①parseGlobal sheet4 列集追加 `['TOP5 接口调用明细','top5Raw','opt']`（缺列兼容旧 9 列文件）；②impCommit 拆分 `gRow.vals.top5Raw` → **IMP_TOP5**（按「名称:次数」lastIndexOf(':') 拆分、次数非数字或 ≤0 的项丢弃、**次数降序取 5 条**）；③P6 底部三块函数化 **renderSvc()**：`#svcApiList` = IMP_TOP5 优先、快照 SERVICE_APIS 兜底（条形宽度按 max 归一）；`#svcStructure` = TOP5 合计 / 首位占比 / 其余 4 项合计**自动测算**；`#svcMon` = 优先 sS.calls → IMP_TOP5 合计 → 快照 TOP5_CALLS（renderAch 内同步）；「服务化路径·服务发布」加 `#svcApis` 接 sS.apis（「服务接口数」列填报值）；④impCommit 内 `if(IMP_TOP5)renderSvc()` + impStatus 回执补「接口调用 TOP5 明细已按填报展示（N 条）」；⑤预览/回执 sheet4 表 10 列（+TOP5 接口调用明细列）；⑥**scaleStage 拉伸铺满**：`scale(${sx},${sy})` 宽高分别缩放（替代原 Math.min 等比缩放在宽高比 >16:9 容器中左右露 #EEF2F8 背景），transform-origin:center center、#viewport flex 居中不变，任意容器比例完全铺满；⑦下载弹窗 sheet4 口径改 10 列；⑧版本 4 处升 build-2.4.24 + changelog r28
- **展示对应关系**：服务发布 = 「服务接口数」列；调用监测 = 「接口调用次数」列（未填→TOP5 合计→快照）；接口调用 TOP5 明细 = 「TOP5 接口调用明细」列；调用结构占比 = 由 TOP5 明细自动测算（无独立填报列）

### r28 验证记录

- `verify-rules.js` **13/13 PASS**（R-11 升 build-2.4.24 / PRD v2.0.7；R-13 模板断言 sheet4 升 10 列 + A1:J3 + J1/J2 样式格 + count=118/uniqueCount=104 + TOP5 示例文本；源码断言新增：IMP_TOP5=null / key==='top5Raw' / if(IMP_TOP5)renderSvc() / function renderSvc / IMP_TOP5=gRow.vals.top5Raw.split / \$('#svcApis') / scale(\${sx},\${sy}) / !Math.min(innerWidth/1920）
- **fixture 重生成**：`_r21_fixture.xlsx` sheet4 追加 J1/J2（说明/表头，inlineStr）+ J3 正式 TOP5 值（婚姻信息核验:92000000;被执行人公示:41000000;信用修复核查:25000000;失信名单检索:18000000;企业资质核验:8000000; → 合计 184,000,000、首位占比 50.0%）；`_sharedstrings_fixture.xlsx` = 新模板重拷贝
- **同源端到端 harness 38 项 ALL-PASS**：新增 T11a（TOP5 按填报明细，快照「门楼信息查询」不再出现）/ T11b（调用结构自动测算 184,000,000 + 50.0% + 92,000,000）/ T11c（服务发布 = 6 项，接服务接口数列）/ T11d（调用监测 210,000,000）/ T11e（回执含 TOP5 提示）/ T11f（拉伸铺满 transform 双参数 scale，正则兼容浏览器序列化空格 `scale(1, 1)`）
- **已知边界**：①TOP5 列选填、未填保持平台快照（SERVICE_APIS / TOP5_CALLS）；②调用结构占比无独立填报列，恒由 TOP5 明细测算；③拉伸铺满在容器比例偏离 16:9 时存在轻微比例变形（用户已确认接受）；④「TOP5 接口调用明细」解析对单项「名称:次数」格式宽松（lastIndexOf(':') 拆分），名称含冒号不影响次数解析

## PRD v2.0.8 关联（N6 r29，2026-11-27）

**用户指令**（附截图）：「导入模板还缺少这块的数据」——红框 = P6「服务化路径」面板（服务发布 5 项 + 进度条 / 调用监测 125,740,861 次 + 进度条 / 「已发布」「调用正常」徽章）。经 AskUserQuestion 确认选定**「补专门列，整块可填」**（数值与状态均补专门填录列，进度条按数值自动测算）。

### r29 服务化路径整块填录（build-2.4.25）

- **模板改造（XML 级，仅 sheet4 + sharedStrings，其余 3 sheet 与全部样式零改动）**：「治理成果与场景服务」sheet 从 10 列扩到 **14 列**，追加 K–N 四个选填列——K「服务发布项数」（数值）/ L「调用监测次数」（数值）/ M「发布状态」（文本，多项分号分隔）/ N「调用状态」（文本，多项分号分隔）；dimension A1:J3→A1:N3、cols 加 11–14 列宽、三行 spans 全改 1:14；sharedStrings 追加 12 个 si（说明行 4 + 表头 4 + 示例 4，示例均含「示例」自动跳过），count 118→130 / uniqueCount 104→116；zip 14,678 B。
- **index.html 导入链路**：①parseGlobal sheet4 列集追加 `['服务发布项数','svcPub','opt']` / `svcMonCnt` / `pubStatus` / `callStatus`（pubStatus/callStatus 走文本键不做数字校验）；②impCommit 拆分写 **IMP_SVCPATH**（`{pub,calls,pubStatus[],callStatus[]}`）；③新增 **renderSvcPath()** 统一渲染「服务化路径」整块——服务发布优先 新列 svcPub → 旧列「服务接口数」sS.apis → 快照 5 项；调用监测优先 新列 svcMonCnt → 旧列 sS.calls → TOP5 合计 → 快照 TOP5_CALLS；两条进度条按填报值相对平台快照基准自动测算并封顶 100%（5 项↔88%、125,740,861 次↔64%，未填保持原值）；状态徽章按「发布状态 / 调用状态」分号拆分生成（未填保持「已发布」「调用正常」）；④renderAch 不再单独管服务化路径，impCommit 只要 sheet4 有有效行即调 renderSvc()（幂等重算三块）；⑤预览/回执 sheet4 表改 14 列（含仅填新列的 gRow 也出回执）+ impStatus 回执补服务化路径提示；⑥下载弹窗 sheet4 口径改 14 列；⑦版本 4 处升 build-2.4.25 + changelog r29。
- **取值优先级**：新列 > 旧列（「服务接口数 / 接口调用次数」）> 快照。fixture 用 K3=8（旧列 G3=6）、L3=180,000,000（旧列 F3=210,000,000）验证新列优先；状态填「试运行 / 调用正常」验证徽章替换。
- **已知边界**：①进度条为相对快照基准的视觉测算（封顶 100%），非业务指标、不参与调平；②状态徽章最多展示 4 个（两列各取前若干），未填保持快照；③新列与旧列可同时填，数值以新列为准（旧列仍驱动 P6 顶部 KPI 与 P3 汇总，二者口径独立）；④未填任何新列时服务化路径完全保持平台快照。

### r29 验证记录

- `verify-rules.js` **13/13 PASS**（R-11 升 build-2.4.25 / PRD v2.0.8；R-13 sheet4 断言升 14 列表头 + A1:N3 + K–N 三行样式格 + spans 1:14 ×3 + count=130/uniqueCount=116 + 4 个示例文本；源码断言新增 IMP_SVCPATH 声明 / pubStatus/callStatus 文本键 / `if(gRow)renderSvc()` / renderSvcPath / svcPubBar / svcMonBar / svcBadges）
- **fixture 重生成**：`_r21_fixture.xlsx` sheet4 追加 K1–N3（说明/表头 inlineStr + 正式值 K3=8 / L3=180000000 / M3=试运行 / N3=调用正常）；`_sharedstrings_fixture.xlsx` = 新模板重拷贝
- **同源端到端 harness 44 项 ALL-PASS**：新增 T12a（服务发布按新列 = 8 项）/ T12b（调用监测新列优先 180,000,000，且不再显示旧列 210,000,000）/ T12c（状态徽章「试运行」「调用正常」，无「已发布」）/ T12d（进度条 100% / 92%）/ T12e（回执表 14 列）/ T12f（回执提示）；同步修正 T4b / T11c / T11d 三条旧断言为新列优先口径
