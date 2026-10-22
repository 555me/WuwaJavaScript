"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BtRemoveNodeTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class BtRemoveNodeTool
{
    constructor(e, t, s, o)
    {
        this.KgS = e;
        this.rfS = t;
        this.ofS = s;
        this.QgS = o;
        this.Definition = {
            Name: "bt_remove_node",
            Description: "从行为树删除节点",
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
                    },
                    NodeId:
                    {
                        Type: "number",
                        Description: "节点 ID"
                    }
                },
                Required: ["Uid", "NodeId"]
            },
            Returns:
            {
                Type: "object",
                Description: "删除节点结果"
            }
        }
    }
    Execute(e, t)
    {
        var s, o, r;
        i = String(e.Uid ?? "");
        c = this.KgS.GetObjectData(i);
        return c?.Tree?.Root ? (r = c.Tree.Root, (s = this.ofS.FindNode(r, Number(e.NodeId))) ? (o = this.rfS.CreateSnapshot(i, "bt_remove_node"), t.SnapshotStack.push(o); t = this.ofS.RemoveNode(r, Number(e.NodeId)); r = {
            ...c,
            Tree:
            {
                ...c.Tree,
                Root: t
            }
        }; this.rfS.SaveObject(r, i), "error" === (c = (0, AiToolUtils_1.validateObjectAfterChange)(i; this.KgS; this.QgS)).Result ? (this.rfS.RestoreSnapshot(o),
        {
            Success: !1,
            Error:
            {
                Code: "VALIDATION_FAILED",
                Message: "行为树修改后校验失败，已回滚",
                Details: c
            }
        }) :
        {
            Success: !0,
            Data:
            {
                RemovedNode: this.ofS.SerializeToView(s, !0),
                Validation: c,
                SnapshotId: o.OperationId
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [i]
            }
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `节点 ${e.NodeId} 不存在`
            }
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "NO_BEHAVIOR_TREE",
                Message: `对象 ${i} 没有行为树`
            }
        }
    }
}
exports.BtRemoveNodeTool = BtRemoveNodeTool;
//# sourceMappingURL=BtRemoveNodeTool.js.map
