"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiffSnapshotTool = void 0;
class DiffSnapshotTool
{
    constructor()
    {
        this.Definition = {
            Name: "diff_snapshot",
            Description: "查看当前连接上下文中某个对象最近一次快照的摘要信息",
            Category: "introspect",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "对象 UID；不传时使用最近一条快照"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "快照摘要信息"
            }
        }
    }
    Execute(e, t)
    {
        const s = void 0 === e.Uid ? void 0 : String(e.Uid);
        e = s ? [...t.SnapshotStack].reverse().find(e => e.ObjectUid === s) : t.SnapshotStack.at(-1);
        return e ?
        {
            Success: !0,
            Data:
            {
                OperationId: e.OperationId,
                ObjectUid: e.ObjectUid,
                Description: e.Description,
                Timestamp: e.Timestamp,
                DataPreview: e.Data
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e.ObjectUid]
            }
        } :
        {
            Success: !1,
            Error:
            {
                Code: "SNAPSHOT_NOT_FOUND",
                Message: s ? `对象 ${s} 没有快照` : "当前连接上下文没有可用快照"
            }
        }
    }
}
exports.DiffSnapshotTool = DiffSnapshotTool;
//# sourceMappingURL=DiffSnapshotTool.js.map
