# -*- coding: utf-8 -*-
"""verify_tpl.py —— 模板 v2.1 结构断言（由 verify-rules.js 调起）
断言结果数据版模板三 sheet 字段行数与关键字段（R-15）：
  数据接入 22 字段（含追加 存储总量/共享属性/数据分级/开放性）
  治理成果 19 字段（成果类型枚举含 沉淀文档）
  场景服务 21 字段（含 所属库）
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
if len(acc) != 22: fails.append('FAIL 数据接入字段数=%d 期望22' % len(acc))
if len(ach) != 19: fails.append('FAIL 治理成果字段数=%d 期望19' % len(ach))
if len(svc) != 21: fails.append('FAIL 场景服务字段数=%d 期望21' % len(svc))
for f in ['存储总量（GB）', '共享属性', '数据分级', '开放性']:
    if f not in acc: fails.append('FAIL 数据接入缺追加字段行: %s' % f)
if '沉淀文档' not in rule(wb['治理成果'], '成果类型'):
    fails.append('FAIL 治理成果·成果类型枚举缺「沉淀文档」')
if '所属库' not in svc: fails.append('FAIL 场景服务缺「所属库」字段行')
# 元数据头 8 字段（三 sheet 一致）
META = ['记录编号', '责任主体', '数据来源', '统计口径', '统计起始时间', '统计截止时间', '状态', '备注']
for nm, fl in [('数据接入', acc), ('治理成果', ach), ('场景服务', svc)]:
    if fl[:8] != META:
        fails.append('FAIL %s 元数据头 8 字段不符: %s' % (nm, fl[:8]))

if fails:
    print('\n'.join(fails))
    sys.exit(1)
print('TEMPLATE-OK：数据接入 22 / 治理成果 19（含沉淀文档枚举）/ 场景服务 21（含所属库），元数据头 8 字段齐备')
