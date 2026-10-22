"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteFlowListTool = void 0;
const EditorObject_1 = require("../../../Common/Operation/EditorObject");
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
        var o = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let i = void 0;
        if (void 0 !== o) i = (0, EditorObject_1.getFlowListIdByUid)(o);
        else
        {
            o = (0, AiToolUtils_1.parseOptionalNumber)(e.FlowListId, "FlowListId");
            if (o.Error) return o.Error;
            i = o.Value
        }
        if (void 0 === i) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 FlowListId 或可解析的 Uid"
            }
        };
        if (!this.dgS.GetById(i)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `流程列表 ${i} 不存在`
            }
        };
        try
        {
            this.tfS.DeleteFlowList(i)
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
        e = (0, EditorObject_1.genFlowUid)(i, 0);
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                FlowListId: i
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
