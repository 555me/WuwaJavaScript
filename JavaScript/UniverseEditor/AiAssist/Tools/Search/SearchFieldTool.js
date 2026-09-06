"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SearchFieldTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
FIELD_MAX_RESULTS_DEFAULT = 20;
FIELD_MAX_RESULTS_LIMIT = 100;
FIELD_SNIPPET_DEFAULT = 80;
op = ["contains", "equals", "greater_than", "less_than"];

function buildPagination(e, t, s)
{
    return {
        Total: t,
        Returned: e,
        HasMore: s + e < t
    }
}

function applySnippet(e, t)
{
    return t <= 0 ? e : e.map(e => (
    {
        ...e,
        Matches: e.Matches.map(e => (
        {
            ...e,
            MatchedValue: (0, ResponseUtil_1.truncateString)(e.MatchedValue, t)
        }))
    }))
}
const descriptions = ["【字段层（中粒度）】在对象字段里按值匹配，返回按对象分组的命中字段路径与匹配值；支持分页。", "【典型场景】找引用某 ID 的对象（如 RewardId=9007）用 Operator=equals；按文本片段搜剧本/对话用 Operator=contains；数值范围用 greater_than / less_than。", "不传 ObjectTypes 跨类型扫描全库；ScopeUids 限定 uid 列表（与 ObjectTypes 同时给时优先 ScopeUids）。"];
class SearchFieldTool
{
    constructor(e)
    {
        this.lsS = e;
        this.Definition = {
            Name: "search_field",
            Description: descriptions.join(" "),
            Category: "search",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Value:
                    {
                        Type: "string",
                        Description: "待匹配的目标值；contains 时按字符串匹配，其它操作按原值比较"
                    },
                    Operator:
                    {
                        Type: "string",
                        Description: "匹配操作符：contains/equals/greater_than/less_than；默认 equals",
                        Enum: ["contains", "equals", "greater_than", "less_than"]
                    },
                    ObjectTypes:
                    {
                        Type: "array",
                        Description: '可选；限定对象类型集合（如 ["Quest","LevelPlay"]）；不传则跨类型扫全库',
                        Items:
                        {
                            Type: "string",
                            Description: "对象类型，如 Quest/LevelPlay/Entity 等"
                        }
                    },
                    ScopeUids:
                    {
                        Type: "array",
                        Description: "可选；限制在指定 uid 列表内搜索（与 ObjectTypes 同时给时优先 ScopeUids）",
                        Items:
                        {
                            Type: "string",
                            Description: "对象 UID"
                        }
                    },
                    MaxResults:
                    {
                        Type: "number",
                        Description: "本次返回的最大条数；默认 20，上限 100"
                    },
                    Offset:
                    {
                        Type: "number",
                        Description: "跳过前 N 条命中；默认 0"
                    },
                    SnippetMaxLength:
                    {
                        Type: "number",
                        Description: "MatchedValue 截断长度；0 表示不截，默认 80"
                    }
                },
                Required: ["Value"]
            },
            Returns:
            {
                Type: "object",
                Description: "按对象分组的命中结果；每个对象包含 Matches 数组，数组项含 FieldPath、FieldName、MatchedValue；含 Pagination"
            }
        }
    }
    Execute(e)
    {
        var t, s, a, i, r, o, n, p;
        return void 0 === e.Value ?
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "Value 不能为空"
            }
        } : (t = e.Operator ?? "equals", op.includes(t) ? (t = t; s = Array.isArray(e.ObjectTypes) ? e.ObjectTypes.map(e => String(e)) : void 0; a = Array.isArray(e.ScopeUids) ? e.ScopeUids.map(e => String(e)) : void 0; i = (0, AiToolUtils_1.clampNumber)(e.MaxResults, FIELD_MAX_RESULTS_DEFAULT, 1, FIELD_MAX_RESULTS_LIMIT); r = (0, AiToolUtils_1.clampNumber)(e.Offset, 0, 0, Number.MAX_SAFE_INTEGER); n = (0, AiToolUtils_1.clampNumber)(e.SnippetMaxLength, FIELD_SNIPPET_DEFAULT, 0, 4096); p = {
            Items: n = applySnippet((o = this.lsS.SearchFields(
            {
                Value: e.Value,
                Operator: t,
                ObjectTypes: s,
                ScopeUids: a,
                MaxResults: i,
                Offset: r
            })).Items, n),
            Pagination: buildPagination(n.length, o.Total, r),
            TotalMatches: n.reduce((e, t) => e + t.Matches.length, 0)
        }, r + n.length < o.Total && (p.NextCallHint = {
            Message: !s && !a ? "存在更多命中；可提高 Offset 翻页，或添加 ObjectTypes / ScopeUids 收窄范围" : "存在更多命中；请提高 Offset 继续翻页",
            ExampleParameters:
            {
                Value: e.Value,
                Operator: t,
                ObjectTypes: s,
                ScopeUids: a,
                Offset: r + n.length,
                MaxResults: i
            }
        }),
        {
            Success: !0,
            Data: p
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: `Operator 必须是 ${op.join(" / ")} 之一`
            }
        })
    }
}
exports.SearchFieldTool = SearchFieldTool;
//# sourceMappingURL=SearchFieldTool.js.map
