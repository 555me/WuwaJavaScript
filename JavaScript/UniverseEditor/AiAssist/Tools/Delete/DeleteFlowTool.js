"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteFlowTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
FlowListManager_1 = require("../../../EditorCommon/FlowListManager");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteFlowTool
{
    constructor(e, o)
    {
        this.NvS = e;
        this.Definition = {
            Name: "delete_flow",
            Description: "删除一个 Flow；当所属 FlowList 中的最后一个 Flow 被删除时，整个 FlowList 文件也会被一并清理。优先使用 Uid。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标 Flow Uid（与 FlowListId+FlowId 二选一）"
                    },
                    FlowListId:
                    {
                        Type: "number",
                        Description: "可选；目标 FlowList Id"
                    },
                    FlowId:
                    {
                        Type: "number",
                        Description: "可选；目标 Flow Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, FlowListId, FlowId }"
            }
        };
        this.ZpS = o ?? FlowListManager_1.FlowListManager.Instance
    }
    Execute(e, o)
    {
        var t = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let i = void 0;
        r = void 0;
        if (void 0 !== t) i = (0, EditorObjectUid_1.getFlowListIdByUid)(t);
        r = (0, EditorObjectUid_1.getFlowIdByUid)(t);
        else
        {
            var s = (0, AiToolUtils_1.parseOptionalNumber)(e.FlowListId, "FlowListId");
            if (s.Error) return s.Error;
            e = (0, AiToolUtils_1.parseOptionalNumber)(e.FlowId, "FlowId");
            if (e.Error) return e.Error;
            i = s.Value;
            r = e.Value
        }
        if (void 0 === i || void 0 === r) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid，或同时提供 FlowListId 与 FlowId"
            }
        };
        s = this.ZpS.GetById(i);
        if (!s) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `流程列表 ${i} 不存在`
            }
        };
        if (!s.Flows.some(e => e.Id === r)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `流程 ${r} 不存在于流程列表 ` + i
            }
        };
        try
        {
            this.NvS.DeleteFlow(i, r)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除流程失败"
                }
            }
        }
        e = t ?? (0, EditorObjectUid_1.genFlowUid)(i, r);
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                FlowListId: i,
                FlowId: r
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteFlowTool = DeleteFlowTool;
//# sourceMappingURL=DeleteFlowTool.js.map
