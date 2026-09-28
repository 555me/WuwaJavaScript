"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.buildNeedLevelDecisionResponse = exports.buildNeedPositionDecisionResponse = exports.buildNeedTemplateDecisionResponse = exports.AI_CREATED_FOLDER_PATH = exports.enforceByteBudget = exports.stripBlacklistedFields = exports.truncateString = void 0;
const TRUNCATE_SUFFIX_TEMPLATE = "...(+%N% chars)";

function truncateString(e, t)
{
    var r;
    return t <= 0 || e.length <= t ? e : (r = e.length - t; r = TRUNCATE_SUFFIX_TEMPLATE.replace("%N%", String(r)), e.slice(0, t) + r)
}

function stripBlacklistedFields(e, n)
{
    let s = 0;
    return {
        Data: function t(e)
        {
            if (Array.isArray(e)) return e.map(e => t(e));
            if (void 0 === e || "object" != typeof e) return e;
            if (null === e) return e;
            var r, o;
            i = {};
            for ([r, o] of Object.entries(e)) n.has(r) ? s += 1 : i[r] = t(o);
            return i
        }(e),
        ExcludedCount: s
    }
}

function enforceByteBudget(e, t)
{
    var r = JSON.stringify(e).length;
    if (t <= 0 || r <= t) return {
        Data: e,
        Truncated: !1,
        ActualBytes: r,
        OmittedKeys: []
    };
    var o, i;
    n = {};
    s = [];
    let a = 2;
    d = !0;
    for ([o, i] of Object.entries(e))
    {
        var l = JSON.stringify(i);
        void 0 !== l && (l = JSON.stringify(o).length + 1 + (d ? 0 : 1) + l.length, a + l > t ? s.push(o) : (n[o] = i, a += l; d = !1))
    }
    return {
        Data: n,
        Truncated: !0,
        ActualBytes: r,
        OmittedKeys: s
    }
}
exports.truncateString = truncateString;
exports.stripBlacklistedFields = stripBlacklistedFields;
exports.enforceByteBudget = enforceByteBudget;
exports.AI_CREATED_FOLDER_PATH = "AiCreated";
const MAX_TEMPLATE_CANDIDATES = 30;

function buildNeedTemplateDecisionResponse(t, e)
{
    var r = t.TemplateName;
    e = e.ListEntityTemplatesDetailed(r);
    r = e.length > MAX_TEMPLATE_CANDIDATES;
    e = (r ? e.slice(0, MAX_TEMPLATE_CANDIDATES) : e).map(e => (
    {
        TemplateId: e.TemplateId,
        Label: `${e.Name} (${e.BlueprintType})`,
        BlueprintType: e.BlueprintType,
        ...void 0 !== t.TemplateId && e.TemplateId === t.TemplateId ?
        {
            Recommended: !0
        } :
        {}
    }));
    let o = "";
    return {
        Success: !1,
        Error:
        {
            Code: "NEED_MORE_CONTEXT",
            Message: o = 0 === e.length ? "TemplateId 未指定，且未能列出可选模板；请让用户提供模板关键字后调用 find_entity_template(Keyword=<模板关键字>) 找到模板，再带上明确的 TemplateId 重新调用本工具。" : "TemplateId 未指定，且无法从工具上下文 primary 推断；请让用户从候选模板中选择其一，带上明确的 TemplateId 重新调用本工具。用户也可不选候选、直接提供 TemplateId。" + (r ? `（候选过多，仅展示前 ${MAX_TEMPLATE_CANDIDATES} 项，可让用户用关键字进一步缩小或调用 find_entity_template。）` : ""),
            Details:
            {
                ArgumentName: "TemplateId",
                Candidates: e,
                Truncated: r
            }
        }
    }
}

function formatPos(e)
{
    return `(${Math.round(e.X??0)}, ${Math.round(e.Y??0)}, ${Math.round(e.Z??0)})`
}

function buildNeedPositionDecisionResponse(e, t)
{
    var r = [];
    t = t.GetCameraHitPosition();
    return t && r.push(
    {
        Position: t,
        Label: "编辑器视线焦点处 " + formatPos(t),
        Source: "camera-hit",
        Recommended: !0
    }), e.ReferencePos && r.push(
    {
        Position: e.ReferencePos,
        Label: "参考对象附近 " + formatPos(e.ReferencePos),
        Source: "primary",
        ...t ?
        {} :
        {
            Recommended: !0
        }
    }), r.push(
    {
        Position:
        {
            X: 0,
            Y: 0,
            Z: 0
        },
        Label: "世界原点 (0, 0, 0)",
        Source: "origin"
    }),
    {
        Success: !1,
        Error:
        {
            Code: "NEED_MORE_CONTEXT",
            Message: "Position 未指定，且无法从 primary 实体推断参考位置；请让用户从候选位置中选择其一，带上明确的 Position 重新调用本工具。用户也可不选候选、直接提供 Position 坐标。",
            Details:
            {
                ArgumentName: "Position",
                Candidates: r
            }
        }
    }
}

function buildNeedLevelDecisionResponse(e)
{
    var t = [];
    let r = "";
    return {
        Success: !1,
        Error:
        {
            Code: "NEED_MORE_CONTEXT",
            Message: r = "conflict" === e.Type ? (t.push(
            {
                LevelId: e.EditorLevelId,
                Label: `当前编辑器打开的关卡 (LevelId=${e.EditorLevelId})`,
                Source: "editor",
                Recommended: !0
            }), t.push(
            {
                LevelId: e.PrimaryLevelId,
                Label: `参考对象所在关卡 (LevelId=${e.PrimaryLevelId})`,
                Source: "primary"
            }), "无法确定目标关卡：参考对象所在关卡与当前编辑器打开的关卡不一致，请让用户从候选中选择其一后，带上明确的 LevelId 重新调用本工具（建议优先用户眼前正在编辑的关卡）。") : "LevelId 未指定，且无法从工具上下文 primary 或当前编辑器推断；请让用户明确提供 LevelId（或先在编辑器中打开目标关卡）后再调用本工具。",
            Details:
            {
                ArgumentName: "LevelId",
                Candidates: t
            }
        }
    }
}
exports.buildNeedTemplateDecisionResponse = buildNeedTemplateDecisionResponse;
exports.buildNeedPositionDecisionResponse = buildNeedPositionDecisionResponse;
exports.buildNeedLevelDecisionResponse = buildNeedLevelDecisionResponse;
//# sourceMappingURL=ResponseUtil.js.map
