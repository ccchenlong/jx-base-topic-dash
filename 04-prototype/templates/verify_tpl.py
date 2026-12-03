# -*- coding: utf-8 -*-
"""verify_tpl.py —— 模板 v2.5 结构断言（由 verify-rules.js 调起）
断言结果数据版模板三 sheet 字段行数与关键字段（R-15）：
  数据接入 17 字段（v2.5 在「接入数据量（条）」后插入必填枚举列「提供方式」；v2.4 移除 统计起始时间/统计截止时间；v2.2 移除 记录编号/共享属性/数据分级/开放性；含 更新时间点/数据时间范围/最后更新日期）
  治理成果 19 字段（v2.4 移除 统计起始时间/统计截止时间；v2.2 移除 记录编号/结果表名称；成果类型枚举含 沉淀文档；v2.3 追加 标准落标覆盖率/数据更新及时率/专项特色指标/工单状态）
  场景服务 19 字段（v2.4 移除 统计起始时间/统计截止时间；v2.2 移除 记录编号；含 所属库；v2.3 追加 调用部门数（家））
全部通过输出 TEMPLATE-OK 并退出 0；任何失败输出 FAIL 行并退出 1。"""
import io, os, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
import openpyxl

base = os.path.dirname(os.path.abspath(__file__))
path = os.path.join(base, '导入模板-结果数据版.xlsx')
fails = []
wb = openpyxl.load_workbook(path)
names = [ws.title for ws in wb.worksheets]
if names != ['数据接入', '治理成果', '场景服务']:
    fails.append('FAIL sheet 名称: %s' % names)

def fields(ws):
    out = []
    for r in range(4, ws.max_row + 1):
        a = ws.cell(r, 1).value
        if a is None:
            break
        out.append(str(a))
    return out

def rule(ws, name):
    for r in range(4, ws.max_row + 1):
        if str(ws.cell(r, 1).value) == name:
            return str(ws.cell(r, 4).value or '')
    return ''

acc = fields(wb['数据接入'])
ach = fields(wb['治理成果'])
svc = fields(wb['场景服务'])
if len(acc) != 17: fails.append('FAIL 数据接入字段数=%d 期望17' % len(acc))
if len(ach) != 19: fails.append('FAIL 治理成果字段数=%d 期望19' % len(ach))
if len(svc) != 19: fails.append('FAIL 场景服务字段数=%d 期望19' % len(svc))
# 历史移除字段不得残留（v2.2 + v2.4）
for f in ['记录编号', '共享属性', '数据分级', '开放性', '统计起始时间', '统计截止时间']:
    if f in acc: fails.append('FAIL 数据接入残留已移除字段: %s' % f)
for f in ['记录编号', '结果表名称', '统计起始时间', '统计截止时间']:
    if f in ach: fails.append('FAIL 治理成果残留已移除字段: %s' % f)
for f in ['记录编号', '统计起始时间', '统计截止时间']:
    if f in svc: fails.append('FAIL 场景服务残留已移除字段: %s' % f)
# 关键字段仍在
for f in ['存储总量（GB）', '更新时间点', '数据时间范围', '最后更新日期', '所属库', '数据目录名称']:
    if f not in acc: fails.append('FAIL 数据接入缺字段行: %s' % f)
# v2.5 提供方式：必填 + 枚举值齐备 + 位于「接入数据量（条）」之后
if '提供方式' not in acc: fails.append('FAIL 数据接入缺 v2.5 字段行: 提供方式')
else:
    if str(wb['数据接入'].cell(4 + acc.index('提供方式'), 3).value or '') != '必填':
        fails.append('FAIL 提供方式约束非「必填」')
    way_enum = str(wb['数据接入'].cell(4 + acc.index('提供方式'), 4).value or '')
    for v in ['库表', '接口', '文件', '库表及接口', '库表或接口']:
        if v not in way_enum: fails.append('FAIL 提供方式枚举缺: %s' % v)
    if acc.index('提供方式') - acc.index('接入数据量（条）') != 1:
        fails.append('FAIL 提供方式未紧随「接入数据量（条）」之后')
if '沉淀文档' not in rule(wb['治理成果'], '成果类型'):
    fails.append('FAIL 治理成果·成果类型枚举缺「沉淀文档」')
for f in ['标准落标覆盖率（%）', '数据更新及时率（%）', '专项特色指标', '工单状态']:
    if f not in ach: fails.append('FAIL 治理成果缺 v2.3 字段行: %s' % f)
if '所属库' not in svc: fails.append('FAIL 场景服务缺「所属库」字段行')
if '调用部门数（家）' not in svc: fails.append('FAIL 场景服务缺 v2.3 字段行: 调用部门数（家）')
# 公共头 5 字段（三 sheet 一致；记录编号与统计起止时间已移出模板，由系统自动生成/补全）
META = ['责任主体', '数据来源', '统计口径', '状态', '备注']
for nm, fl in [('数据接入', acc), ('治理成果', ach), ('场景服务', svc)]:
    if fl[:5] != META:
        fails.append('FAIL %s 公共头 5 字段不符: %s' % (nm, fl[:5]))

if fails:
    print('\n'.join(fails))
    sys.exit(1)
print('TEMPLATE-OK：数据接入 17（含 v2.5 提供方式必填枚举列）/ 治理成果 19（含沉淀文档枚举+4 个 v2.3 选填字段）/ 场景服务 19（含所属库+调用部门数），公共头 5 字段齐备，v2.2/v2.4 移除字段无残留')
