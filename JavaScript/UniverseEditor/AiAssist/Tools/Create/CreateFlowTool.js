"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateFlowTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class CreateFlowTool
{
    constructor(e, t, o)
    {
        this.WgS = e;
        this.KgS = t;
        this.QgS = o;
        this.Definition = {
            Name: "create_flow",
            Description: "在指定 FlowList 下创建一个新的 Flow。FlowListId 缺省时尝试从当前工具上下文 primary 推断。",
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
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, FlowId, FlowListId, DisplayName, Validation }"
            }
        }
    }
    Execute(e, t)
    {
        var e = "number" == typeof e.FlowListId ? e.FlowListId : Number(e.FlowListId);
        let o = Number.isFinite(e) && 0 < e ? e : void 0;
        if (void 0 === (o = void 0 !== o || !(e = (0, AiToolUtils_1.getPrimaryContextObject)(t)) || "Flow" !== e.ObjectType && "FlowState" !== e.ObjectType ? o : (0, EditorObjectUid_1.getFlowListIdByUid)(e.Uid))) return {
            Success: !1,
            Error:
            {
                Code: "NEED_MORE_CONTEXT",
                Message: "缺少 FlowListId，且无法从当前工具上下文 primary 推断。"
            }
        };
        try
        {
            var i = this.WgS.CreateFlow(o);
            r = (0, AiToolUtils_1.validateObjectAfterChange)(i.Uid; this.KgS; this.QgS);
            return {
                Success: !0,
                Data:
                {
                    Uid: i.Uid,
                    FlowId: i.Flow.Id,
                    FlowListId: o,
                    DisplayName: this.KgS.GetDisplayName(i.Uid),
                    FilePath: this.KgS.GetFilePath(i.Uid),
                    Validation: r
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [i.Uid]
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
                    Message: e instanceof Error ? e.message : "创建 Flow 失败"
                }
            }
        }
    }
}
exports.CreateFlowTool = CreateFlowTool;
//# sourceMappingURL=CreateFlowTool.js.map
