"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReadObjectTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
READ_OBJECT_MAX_BYTES = 65536;
readObjectDefaultExcludedFieldNames = ["ActionId", "ActionGuid", "Guid"];
class ReadObjectTool
{
    constructor(e, t)
    {
        this.KgS = e;
        this.QgS = t;
        this.Definition = {
            Name: "read_object",
            Description: "读取对象完整数据或指定字段（按字段名黑名单剔除噪声字段，超出 64KB 时按顶层字段贪心截断）。使用 FieldPaths 时返回会附带 RequestedFieldPaths / ResolvedFieldPaths / MissingFieldPaths，方便诊断深路径未命中。",
            Category: "read",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "对象 UID"
                    },
                    FieldPaths:
                    {
                        Type: "array",
                        Description: "可选；按路径读取（不传则读取整对象）。深路径未命中时返回会出现在 MissingFieldPaths 中。",
                        Items:
                        {
                            Type: "string",
                            Description: "字段路径，例如 Components.Move.Speed"
                        }
                    },
                    ExcludeFields:
                    {
                        Type: "array",
                        Description: "在默认黑名单基础上额外剔除的字段名（按字段名匹配，递归生效）",
                        Items:
                        {
                            Type: "string",
                            Description: "字段名（不带路径）"
                        }
                    },
                    IncludeExcluded:
                    {
                        Type: "boolean",
                        Description: "为 true 时禁用所有黑名单（包括默认与 ExcludeFields），完整返回原始字段；默认 false"
                    }
                },
                Required: ["Uid"]
            },
            Returns:
            {
                Type: "object",
                Description: "对象数据（含黑名单与截断元信息）"
            }
        }
    }
    Execute(e)
    {
        var t = String(e.Uid ?? "");
        s = this.KgS.GetObjectData(t);
        i = this.KgS.GetSchemeType(t);
        if (!s || !i) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${t} 不存在`
            }
        };
        var a = !0 === e.IncludeExcluded;
        d = Array.isArray(e.ExcludeFields) ? e.ExcludeFields.map(e => String(e)) : [];
        a = a ? [] : Array.from(new Set([...readObjectDefaultExcludedFieldNames, ...d]));
        o = new Set(a);
        d = Array.isArray(e.FieldPaths) ? e.FieldPaths : void 0;
        if (!d || 0 === d.length)
        {
            var e = 0 < o.size ? (0, ResponseUtil_1.stripBlacklistedFields)(s, o) :
            {
                Data: s,
                ExcludedCount: 0
            };
            r = (0, AiToolUtils_1.isObject)(e.Data) ? e.Data :
            {
                Value: e.Data
            };
            const D = (0, ResponseUtil_1.enforceByteBudget)(r, READ_OBJECT_MAX_BYTES);
            return {
                Success: !0,
                Data:
                {
                    Uid: t,
                    ObjectType: this.KgS.GetObjectType(t),
                    DisplayName: this.KgS.GetDisplayName(t),
                    FilePath: this.KgS.GetFilePath(t),
                    ExcludedFields: a,
                    ExcludedCount: e.ExcludedCount,
                    Truncated: D.Truncated,
                    TruncatedReason: D.Truncated ? "max_bytes" : "none",
                    TruncationDetails: D.Truncated ?
                    {
                        ActualBytes: D.ActualBytes,
                        MaxBytes: READ_OBJECT_MAX_BYTES,
                        TopLevelKeysOmitted: D.OmittedKeys,
                        Hint: 0 < D.OmittedKeys.length ? `Use FieldPaths to read omitted sub-trees, e.g. FieldPaths=['${D.OmittedKeys[0]}'].` : "对象自身体积超过 MaxBytes，请使用 FieldPaths 读取关键子树。"
                    } : void 0,
                    Data: D.Data
                }
            }
        }
        var r = d.map(e => String(e));
        l = new Set;
        n = [];
        c = [];
        for (const F of r)(l.has(F) ? c : (l.add(F), n)).push(F);
        var u = {};
        p = [];
        T = [];
        let h = 0;
        var _ = (0, AiToolUtils_1.resolveSchemeLevelId)(t, i);
        for (const m of n)
        {
            var E;
            y = this.QgS.TryGetFieldValue(
            {
                ObjectUid: t,
                SchemeType: i,
                Value: s,
                FieldPath: m,
                LevelId: _
            });
            y.Found ? (p.push(m); y = y.Value, 0 < o.size ? (E = (0, ResponseUtil_1.stripBlacklistedFields)(y, o), u[m] = E.Data, h += E.ExcludedCount) : u[m] = y) : T.push(m)
        }
        const D = (0, ResponseUtil_1.enforceByteBudget)(u, READ_OBJECT_MAX_BYTES);
        e = D.Truncated ? "请减少 FieldPaths 数量或拆分多次调用读取被省略的字段。" : void 0;
        d = 0 < T.length ? `有 ${T.length} 个路径未在 Scheme 迭代器中命中。常见原因：路径深层引用了非 Scheme 暴露字段、组件名拼写不一致、或需要使用 read_scheme_metadata 查询合法路径。可先用顶层路径（如 'Components.<ComponentName>'）确认存在性，再逐级深入。` : void 0;
        return {
            Success: !0,
            Data:
            {
                Uid: t,
                ExcludedFields: a,
                ExcludedCount: h,
                RequestedFieldPaths: r,
                ResolvedFieldPaths: p,
                MissingFieldPaths: T,
                DuplicateFieldPaths: c,
                Truncated: D.Truncated,
                TruncatedReason: D.Truncated ? "max_bytes" : "none",
                TruncationDetails: D.Truncated ?
                {
                    ActualBytes: D.ActualBytes,
                    MaxBytes: READ_OBJECT_MAX_BYTES,
                    TopLevelKeysOmitted: D.OmittedKeys,
                    Hint: e
                } : void 0,
                Hint: d,
                Fields: D.Data
            }
        }
    }
}
exports.ReadObjectTool = ReadObjectTool;
//# sourceMappingURL=ReadObjectTool.js.map
