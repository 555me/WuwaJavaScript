"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SearchObjectTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
OBJECT_MAX_RESULTS_DEFAULT = 20;
OBJECT_MAX_RESULTS_LIMIT = 100;
OBJECT_SNIPPET_DEFAULT = 80;
numberKeywordRegex = /^[0-9]+$/;
numericUidBuilders = {
    BehaviorTreeFragment: EditorObjectUid_1.genBehaviorTreeFragmentUid,
    CommonBt: EditorObjectUid_1.genCommonBtUid,
    Prefab: EditorObjectUid_1.genPrefabUid,
    Quest: EditorObjectUid_1.genQuestUid
};

function buildPagination(e, t, r)
{
    return {
        Total: t,
        Returned: e,
        HasMore: r + e < t
    }
}

function applySnippet(e, t)
{
    return t <= 0 ? e : e.map(e => (
    {
        ...e,
        DisplayName: (0, ResponseUtil_1.truncateString)(e.DisplayName, t)
    }))
}
const descriptions = ["仅用于按对象自身的 DisplayName / FilePath / UID / BtNode 名定位对象；不能搜索对象字段中的值或引用了某对象的对象，后两类需求分别使用 search_field 或 search_reference。", "UID 构造规则：Quest=q_<QuestId>；Prefab=p_<PrefabId>；BehaviorTreeFragment=bf_<FragmentId>；CommonBt=cb_<CommonBtId>；EntityTemplate=et_<BlueprintType>；Entity=e_<LevelId>_<EntityId>；LevelPlay=l_<LevelId>_<LevelPlayId>；Flow=f_<FlowListId>_<FlowId>；FlowState=fs_<FlowListId>_<FlowId>_<StateId>。", "Keyword 是纯数字时，必须先构造完整 UID：仅当 ObjectTypes 唯一指定 Quest、Prefab、BehaviorTreeFragment 或 CommonBt 时可自动补前缀；其它情况若缺少对象类型、LevelId、FlowListId、FlowId 或 BlueprintType，必须通过 MCP 的 ue_ask_user 请用户补充，再以完整 UID 重试，禁止改用 search_field 猜测。"];
class SearchObjectTool
{
    constructor(e)
    {
        this.$vS = e;
        this.Definition = {
            Name: "search_object",
            Description: descriptions.join(" "),
            Category: "search",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Keyword:
                    {
                        Type: "string",
                        Description: "对象名、文件路径、完整 UID 或 BtNode 名。纯数字不是完整 UID，需结合 ObjectTypes 构造；信息不足时 Agent 必须通过 ue_ask_user 补充"
                    },
                    ObjectTypes:
                    {
                        Type: "array",
                        Description: '可选；限定对象类型集合（如 ["Quest","LevelPlay"]）',
                        Items:
                        {
                            Type: "string",
                            Description: "对象类型，如 Quest/LevelPlay/Entity 等"
                        }
                    },
                    WholeWord:
                    {
                        Type: "boolean",
                        Description: "可选；为 true 时进行全字匹配。关键字是纯数字时会自动启用以避免 uid 子串噪声。"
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
                        Description: "DisplayName 截断长度；0 表示不截，默认 80"
                    }
                },
                Required: ["Keyword"]
            },
            Returns:
            {
                Type: "object",
                Description: "搜索结果（含 Items / Pagination + 可选 NextCallHint）"
            }
        }
    }
    Execute(e)
    {
        var t = String(e.Keyword ?? "");
        if (!t) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "Keyword 不能为空"
            }
        };
        var r = (0, AiToolUtils_1.clampNumber)(e.MaxResults, OBJECT_MAX_RESULTS_DEFAULT, 1, OBJECT_MAX_RESULTS_LIMIT);
        i = (0, AiToolUtils_1.clampNumber)(e.Offset, 0, 0, Number.MAX_SAFE_INTEGER);
        o = (0, AiToolUtils_1.clampNumber)(e.SnippetMaxLength, OBJECT_SNIPPET_DEFAULT, 0, 4096);
        s = Array.isArray(e.ObjectTypes) ? e.ObjectTypes.map(e => String(e)) : void 0;
        a = numberKeywordRegex.test(t);
        let l = t;
        if (a)
        {
            var n = 1 === s?.length ? s[0] : void 0;
            n = n ? numericUidBuilders[n] : void 0;
            if (!n) return {
                Success: !1,
                Error:
                {
                    Code: "NEED_MORE_CONTEXT",
                    Message: "纯数字 Keyword 无法唯一构造对象 UID；请通过 MCP 的 ue_ask_user 让用户补充对象类型及 UID 所需的层级 ID，然后使用完整 UID 重新调用 search_object。",
                    Details:
                    {
                        ToolName: "ue_ask_user",
                        ArgumentName: "Keyword",
                        NumericKeyword: t,
                        ObjectTypes: s,
                        RequiredUidFormats:
                        {
                            Entity: "e_<LevelId>_<EntityId>",
                            EntityTemplate: "et_<BlueprintType>",
                            Flow: "f_<FlowListId>_<FlowId>",
                            FlowState: "fs_<FlowListId>_<FlowId>_<StateId>",
                            LevelPlay: "l_<LevelId>_<LevelPlayId>"
                        }
                    }
                }
            };
            l = n(Number(t))
        }
        n = "boolean" == typeof e.WholeWord ? e.WholeWord : a;
        e = this.$vS.SearchObjects(
        {
            Keyword: l,
            ObjectTypes: s,
            WholeWord: n,
            MaxResults: r,
            Offset: i
        });
        a = applySnippet(e.Items, o);
        s = {
            Items: a,
            Pagination: buildPagination(a.length, e.Total, i)
        };
        return i + a.length < e.Total && (s.NextCallHint = {
            Message: "存在更多命中；请提高 Offset 继续翻页",
            ExampleParameters:
            {
                Keyword: t,
                Offset: i + a.length,
                MaxResults: r
            }
        }),
        {
            Success: !0,
            Data: s
        }
    }
}
exports.SearchObjectTool = SearchObjectTool;
//# sourceMappingURL=SearchObjectTool.js.map
