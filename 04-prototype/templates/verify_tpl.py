# -*- coding: utf-8 -*-
"""verify_tpl.py —— 模板 v2.2 结构断言（由 verify-rules.js 调起）
断言结果数据版模板三 sheet 字段行数与关键字段（R-15）：
  数据接入 18 字段（v2.2 移除 记录编号/共享属性/数据分级/开放性；含 更新时间点/数据时间范围/最后更新日期）
  治理成果 17 字段（v2.2 移除 记录编号/结果表名称；成果类型枚举含 沉淀文档）
  场景服务 20 字段（v2.2 移除 记录编号；含 所属库）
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
if len(acc) != 18: fails.append('FAIL 数据接入字段数=%d 期望18' % len(acc))
if len(ach) != 17: fails.append('FAIL 治理成果字段数=%d 期望17' % len(ach))
if len(svc) != 20: fails.append('FAIL 场景服务字段数=%d 期望20' % len(svc))
# r34 移除字段不得残留
for f in ['记录编号', '共享属性', '数据分级', '开放性']:
    if f in acc: fails.append('FAIL 数据接入残留已移除字段: %s' % f)
for f in ['记录编号', '结果表名称']:
    if f in ach: fails.append('FAIL 治理成果残留已移除字段: %s' % f)
if '记录编号' in svc: fails.append('FAIL 场景服务残留已移除字段: 记录编号')
# 关键字段仍在
for f in ['存储总量（GB）', '更新时间点', '数据时间范围', '最后更新日期', '所属库', '数据目录名称']:
    if f not in acc: fails.append('FAIL 数据接入缺字段行: %s' % f)
if '沉淀文档' not in rule(wb['治理成果'], '成果类型'):
    fails.append('FAIL 治理成果·成果类型枚举缺「沉淀文档」')
if '所属库' not in svc: fails.append('FAIL 场景服务缺「所属库」字段行')
# 公共头 7 字段（三 sheet 一致；记录编号已移出模板，由系统自动生成）
META = ['责任主体', '数据来源', '统计口径', '统计起始时间', '统计截止时间', '状态', '备注']
for nm, fl in [('数据接入', acc), ('治理成果', ach), ('场景服务', svc)]:
    if fl[:7] != META:
        fails.append('FAIL %s 公共头 7 字段不符: %s' % (nm, fl[:7]))

if fails:
    print('\n'.join(fails))
    sys.exit(1)
print('TEMPLATE-OK：数据接入 18 / 治理成果 17（含沉淀文档枚举）/ 场景服务 20（含所属库），公共头 7 字段齐备，v2.2 移除字段无残留')
