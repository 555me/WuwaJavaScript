"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteBehaviorTreeFragmentTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
BehaviorTreeFragmentManager_1 = require("../../../EditorCommon/BehaviorTreeFragmentManager");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteBehaviorTreeFragmentTool
{
    constructor(e, r)
    {
        this.tfS = e;
        this.Definition = {
            Name: "delete_behavior_tree_fragment",
            Description: "删除一个行为树片段（BehaviorTreeFragment）。优先使用 Uid，亦可显式传 FragmentId。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标行为树片段 Uid（与 FragmentId 二选一）"
                    },
                    FragmentId:
                    {
                        Type: "number",
                        Description: "可选；目标行为树片段 Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, FragmentId }"
            }
        };
        this.CgS = r ?? BehaviorTreeFragmentManager_1.BehaviorTreeFragmentManager.Instance
    }
    Execute(e, r)
    {
        var t = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let i = void 0;
        if (void 0 !== t)
        {
            var o = t.split("_");
            o = parseInt(o[1] ?? "", 10);
            Number.isFinite(o) && (i = o)
        }
        else
        {
            o = (0, AiToolUtils_1.parseOptionalNumber)(e.FragmentId, "FragmentId");
            if (o.Error) return o.Error;
            i = o.Value
        }
        if (void 0 === i) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid 或 FragmentId"
            }
        };
        if (!this.CgS.GetFragmentById(i)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `行为树片段 ${i} 不存在`
            }
        };
        try
        {
            this.tfS.DeleteBehaviorTreeFragment(i)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除行为树片段失败"
                }
            }
        }
        e = t ?? (0, EditorObjectUid_1.genBehaviorTreeFragmentUid)(i);
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                FragmentId: i
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteBehaviorTreeFragmentTool = DeleteBehaviorTreeFragmentTool;
//# sourceMappingURL=DeleteBehaviorTreeFragmentTool.js.map
