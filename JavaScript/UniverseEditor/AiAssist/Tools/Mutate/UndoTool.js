"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UndoTool = void 0;
class UndoTool
{
    constructor(e)
    {
        this.HvS = e;
        this.Definition = {
            Name: "undo",
            Description: "撤销最近一次修改",
            Category: "mutate",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "对象 UID"
                    }
                },
                Required: ["Uid"]
            },
            Returns:
            {
                Type: "object",
                Description: "撤销结果"
            }
        }
    }
    Execute(e, t)
    {
        var e = String(e.Uid ?? "");
        s = t.SnapshotStack.map(e => e.ObjectUid).lastIndexOf(e);
        return s < 0 ?
        {
            Success: !1,
            Error:
            {
                Code: "NO_SNAPSHOT",
                Message: `对象 ${e} 没有可撤销快照`
            }
        } : ([s] = t.SnapshotStack.splice(s, 1); this.HvS.RestoreSnapshot(s),
        {
            Success: !0,
            Data:
            {
                RestoredSnapshotId: s.OperationId,
                RemainingSnapshots: t.SnapshotStack.length
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        })
    }
}
exports.UndoTool = UndoTool;
//# sourceMappingURL=UndoTool.js.map
