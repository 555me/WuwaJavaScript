"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteFlowStateTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
FlowListManager_1 = require("../../../EditorCommon/FlowListManager");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteFlowStateTool
{
    constructor(e, t)
    {
        this.NvS = e;
        this.Definition = {
            Name: "delete_flow_state",
            Description: "删除一个 FlowState；不会清理其他 State 中残留的引用。优先使用 Uid。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标 FlowState Uid（与 FlowListId+FlowId+StateId 二选一）"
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
                    },
                    StateId:
                    {
                        Type: "number",
                        Description: "可选；目标 State Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, FlowListId, FlowId, StateId }"
            }
        };
        this.ZpS = t ?? FlowListManager_1.FlowListManager.Instance
    }
    Execute(e, t)
    {
        var o = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let i = void 0;
        r = void 0;
        s = void 0;
        if (void 0 !== o)
        {
            var [d, l, a] = (0, EditorObjectUid_1.getFlowStateIdByUid)(o);
            i = d;
            r = l;
            s = a
        }
        else
        {
            d = (0, AiToolUtils_1.parseOptionalNumber)(e.FlowListId, "FlowListId");
            if (d.Error) return d.Error;
            l = (0, AiToolUtils_1.parseOptionalNumber)(e.FlowId, "FlowId");
            if (l.Error) return l.Error;
            a = (0, AiToolUtils_1.parseOptionalNumber)(e.StateId, "StateId");
            if (a.Error) return a.Error;
            i = d.Value;
            r = l.Value;
            s = a.Value
        }
        if (void 0 === i || void 0 === r || void 0 === s) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid，或同时提供 FlowListId、FlowId 与 StateId"
            }
        };
        e = this.ZpS.GetById(i);
        if (!e) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `流程列表 ${i} 不存在`
            }
        };
        d = e.Flows.find(e => e.Id === r);
        if (!d) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `流程 ${r} 不存在于流程列表 ` + i
            }
        };
        if (!d.States.some(e => e.Id === s)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `状态 ${s} 不存在于流程 ` + r
            }
        };
        try
        {
            this.NvS.DeleteFlowState(i, r, s)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除状态失败"
                }
            }
        }
        l = o ?? (0, EditorObjectUid_1.genFlowStateUid)(i, r, s);
        return {
            Success: !0,
            Data:
            {
                Uid: l,
                FlowListId: i,
                FlowId: r,
                StateId: s
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [l]
            }
        }
    }
}
exports.DeleteFlowStateTool = DeleteFlowStateTool;
//# sourceMappingURL=DeleteFlowStateTool.js.map
