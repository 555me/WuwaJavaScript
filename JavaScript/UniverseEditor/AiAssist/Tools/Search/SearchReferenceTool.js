"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SearchReferenceTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
REF_DEPTH_DEFAULT = 1;
REF_DEPTH_LIMIT = 5;
REF_MAX_REFS_DEFAULT = 30;
REF_MAX_REFS_LIMIT = 100;
REF_MAX_CHAINS_DEFAULT = 10;
REF_MAX_CHAINS_LIMIT = 50;
refTypes = ["referenced_by", "references", "all"];

function resolveRelationFlag(e)
{
    switch (e)
    {
        case "referenced_by":
            return 73;
        case "references":
            return 38;
        default:
            return 111
    }
}
class SearchReferenceTool
{
    constructor(e)
    {
        this.WvS = e;
        this.Definition = {
            Name: "search_reference",
            Description: "搜索对象引用关系：返回 Refs（直接引用列表）与 Chains（父子链结构）。默认 RefType=all（双向），Depth=1；超量结果会按 MaxRefs/MaxChains 截断并提示。",
            Category: "search",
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
                    RefType:
                    {
                        Type: "string",
                        Description: "引用类型：referenced_by（被引用方）/ references（引用方）/ all（双向）；默认 all",
                        Enum: ["referenced_by", "references", "all"]
                    },
                    Depth:
                    {
                        Type: "number",
                        Description: "遍历深度；默认 1，上限 5"
                    },
                    IncludeTypes:
                    {
                        Type: "array",
                        Description: "可选；按对象类型过滤返回项",
                        Items:
                        {
                            Type: "string",
                            Description: "对象类型，如 Quest/LevelPlay/Entity 等"
                        }
                    },
                    MaxRefs:
                    {
                        Type: "number",
                        Description: "Refs 列表最大返回条数；默认 30，上限 100"
                    },
                    MaxChains:
                    {
                        Type: "number",
                        Description: "Chains 列表最大返回条数；默认 10，上限 50"
                    }
                },
                Required: ["Uid"]
            },
            Returns:
            {
                Type: "object",
                Description: "引用关系（含截断元信息）"
            }
        }
    }
    Execute(e)
    {
        var r, s, t, i, a, n, T, o, _, c, R;
        l = String(e.Uid ?? "");
        return l ? (r = String(e.RefType ?? "all"), refTypes.includes(r) ? (r = r; s = (0, AiToolUtils_1.clampNumber)(e.Depth, REF_DEPTH_DEFAULT, 1, REF_DEPTH_LIMIT); t = (0, AiToolUtils_1.clampNumber)(e.MaxRefs, REF_MAX_REFS_DEFAULT, 1, REF_MAX_REFS_LIMIT); i = (0, AiToolUtils_1.clampNumber)(e.MaxChains, REF_MAX_CHAINS_DEFAULT, 1, REF_MAX_CHAINS_LIMIT); e = Array.isArray(e.IncludeTypes) ? e.IncludeTypes.map(e => String(e)) : void 0; n = resolveRelationFlag(r); a = this.WvS.GetRefs(l, n, s, e); n = this.WvS.GetRefChains(l, n); T = a.slice(0, t); o = n.slice(0, i); _ = a.length > T.length; c = n.length > o.length; R = {
            CenterUid: l,
            RefType: r,
            Depth: s,
            Refs: T,
            Chains: o,
            TotalRefs: a.length,
            TotalChains: n.length,
            Truncated: _ || c
        }, (_ || c) && (R.TruncationDetails = {
            Refs:
            {
                Total: a.length,
                Returned: T.length,
                OmittedCount: a.length - T.length
            },
            Chains:
            {
                Total: n.length,
                Returned: o.length,
                OmittedCount: n.length - o.length
            }
        }; R.NextCallHint = {
            Message: "结果被截断；可缩小 Depth、传 IncludeTypes 过滤类型，或提高 MaxRefs/MaxChains 上限继续查看",
            ExampleParameters:
            {
                Uid: l,
                RefType: r,
                Depth: s,
                IncludeTypes: e,
                MaxRefs: _ ? Math.min(REF_MAX_REFS_LIMIT, 2 * t) : t,
                MaxChains: c ? Math.min(REF_MAX_CHAINS_LIMIT, 2 * i) : i
            }
        }),
        {
            Success: !0,
            Data: R
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: `RefType 必须是 ${refTypes.join(" / ")} 之一`
            }
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "Uid 不能为空"
            }
        }
    }
}
exports.SearchReferenceTool = SearchReferenceTool;
//# sourceMappingURL=SearchReferenceTool.js.map
