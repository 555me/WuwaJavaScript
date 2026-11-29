"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateFlowStateTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class CreateFlowStateTool
{
    constructor(e, t, o)
    {
        this.AvS = e;
        this.UvS = t;
        this.xvS = o;
        this.Definition = {
            Name: "create_flow_state",
            Description: "在指定 Flow 下创建一个新的 State。FlowListId / FlowId 缺省时尝试从当前工具上下文 primary 推断。",
            Category: "create",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    FlowListId:
                    {
                        Type: "number",
                        Description: "目标 FlowList Id；缺省时按工具上下文 primary 推断"
                    },
                    FlowId:
                    {
                        Type: "number",
                        Description: "目标 Flow Id；缺省时按工具上下文 primary 推断"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, StateId, FlowId, FlowListId, DisplayName, Validation }"
            }
        }
    }
    Execute(e, t)
    {
        var o = "number" == typeof e.FlowListId ? e.FlowListId : Number(e.FlowListId);
        e = "number" == typeof e.FlowId ? e.FlowId : Number(e.FlowId);
        let i = Number.isFinite(o) && 0 < o ? o : void 0;
        r = Number.isFinite(e) && 0 < e ? e : void 0;
        if (void 0 !== i && void 0 !== r || !(o = (0, AiToolUtils_1.getPrimaryContextObject)(t)) || "Flow" !== o.ObjectType && "FlowState" !== o.ObjectType || (i ??= (0, EditorObjectUid_1.getFlowListIdByUid)(o.Uid), r ??= (0, EditorObjectUid_1.getFlowIdByUid)(o.Uid)), void 0 === i || void 0 === r) return {
            Success: !1,
            Error:
            {
                Code: "NEED_MORE_CONTEXT",
                Message: "缺少 FlowListId 或 FlowId，且无法从当前工具上下文 primary 推断。"
            }
        };
        try
        {
            var s = this.AvS.CreateFlowState(i, r);
            a = (0, AiToolUtils_1.validateObjectAfterChange)(s.Uid; this.UvS; this.xvS);
            return {
                Success: !0,
                Data:
                {
                    Uid: s.Uid,
                    StateId: s.State.Id,
                    FlowId: r,
                    FlowListId: i,
                    DisplayName: this.UvS.GetDisplayName(s.Uid),
                    FilePath: this.UvS.GetFilePath(s.Uid),
                    Validation: a
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [s.Uid]
                }
            }
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "CREATE_FAILED",
                    Message: e instanceof Error ? e.message : "创建 FlowState 失败"
                }
            }
        }
    }
}
exports.CreateFlowStateTool = CreateFlowStateTool;
//# sourceMappingURL=CreateFlowStateTool.js.map
