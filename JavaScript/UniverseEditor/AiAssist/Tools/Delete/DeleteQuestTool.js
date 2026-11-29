"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteQuestTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteQuestTool
{
    constructor(e, t)
    {
        this.NvS = e;
        this.UvS = t;
        this.Definition = {
            Name: "delete_quest",
            Description: "删除一个任务（Quest）；不会清理引用此任务的其他对象。优先使用 Uid，亦可显式传 QuestId。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标 Quest Uid（与 QuestId 二选一）"
                    },
                    QuestId:
                    {
                        Type: "number",
                        Description: "可选；目标任务 Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, QuestId }"
            }
        }
    }
    Execute(e, t)
    {
        var s = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let r = void 0;
        if (void 0 !== s)
        {
            var i = s.split("_");
            i = parseInt(i[1] ?? "", 10);
            Number.isFinite(i) && (r = i)
        }
        else
        {
            i = (0, AiToolUtils_1.parseOptionalNumber)(e.QuestId, "QuestId");
            if (i.Error) return i.Error;
            r = i.Value
        }
        if (void 0 === r) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid 或 QuestId"
            }
        };
        e = s ?? (0, EditorObjectUid_1.genQuestUid)(r);
        if (!this.UvS.GetObjectData(e)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `任务 ${e} 不存在`
            }
        };
        try
        {
            this.NvS.DeleteQuest(r)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除任务失败"
                }
            }
        }
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                QuestId: r
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteQuestTool = DeleteQuestTool;
//# sourceMappingURL=DeleteQuestTool.js.map
