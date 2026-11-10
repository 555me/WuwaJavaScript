"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteFlowListTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
FlowListManager_1 = require("../../../EditorCommon/FlowListManager");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteFlowListTool
{
    constructor(e, t)
    {
        this.tfS = e;
        this.Definition = {
            Name: "delete_flow_list",
            Description: "删除整个 FlowList 文件（含多语言文本文件）；优先使用 FlowListId，亦可从 Flow/FlowState Uid 推断。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；任一 Flow / FlowState Uid，将从中解析出 FlowListId"
                    },
                    FlowListId:
                    {
                        Type: "number",
                        Description: "可选；目标 FlowList Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, FlowListId }"
            }
        };
        this.dgS = t ?? FlowListManager_1.FlowListManager.Instance
    }
    Execute(e, t)
    {
        var i = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let o = void 0;
        if (void 0 !== i) o = (0, EditorObjectUid_1.getFlowListIdByUid)(i);
        else
        {
            i = (0, AiToolUtils_1.parseOptionalNumber)(e.FlowListId, "FlowListId");
            if (i.Error) return i.Error;
            o = i.Value
        }
        if (void 0 === o) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 FlowListId 或可解析的 Uid"
            }
        };
        if (!this.dgS.GetById(o)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `流程列表 ${o} 不存在`
            }
        };
        try
        {
            this.tfS.DeleteFlowList(o)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除流程列表失败"
                }
            }
        }
        e = (0, EditorObjectUid_1.genFlowUid)(o, 0);
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                FlowListId: o
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteFlowListTool = DeleteFlowListTool;
//# sourceMappingURL=DeleteFlowListTool.js.map
