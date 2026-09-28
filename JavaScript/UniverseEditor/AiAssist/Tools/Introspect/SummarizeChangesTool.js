"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SummarizeChangesTool = void 0;
class SummarizeChangesTool
{
    constructor()
    {
        this.Definition = {
            Name: "summarize_changes",
            Description: "汇总当前连接内已记录的对象变更快照",
            Category: "introspect",
            Parameters:
            {
                Type: "object",
                Properties:
                {}
            },
            Returns:
            {
                Type: "object",
                Description: "连接上下文变更摘要"
            }
        }
    }
    Execute(e, t)
    {
        t = t.SnapshotStack.map(e => (
        {
            OperationId: e.OperationId,
            ObjectUid: e.ObjectUid,
            Description: e.Description,
            Timestamp: e.Timestamp
        }));
        return {
            Success: !0,
            Data:
            {
                TotalSnapshots: t.length,
                AffectedObjects: Array.from(new Set(t.map(e => e.ObjectUid))),
                Changes: t
            }
        }
    }
}
exports.SummarizeChangesTool = SummarizeChangesTool;
//# sourceMappingURL=SummarizeChangesTool.js.map
