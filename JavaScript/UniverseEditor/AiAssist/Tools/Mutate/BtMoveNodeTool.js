"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BtMoveNodeTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class BtMoveNodeTool
{
    constructor(e, t, s, o)
    {
        this.KgS = e;
        this.rfS = t;
        this.ofS = s;
        this.QgS = o;
        this.Definition = {
            Name: "bt_move_node",
            Description: "移动行为树节点",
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
                    },
                    NewParentId:
                    {
                        Type: "number",
                        Description: "新父节点 ID"
                    }
                },
                Required: ["Uid", "NodeId", "NewParentId"]
            },
            Returns:
            {
                Type: "object",
                Description: "移动节点结果"
            }
        }
    }
    Execute(e, t)
    {
        var s;
        o = String(e.Uid ?? "");
        i = this.KgS.GetObjectData(o);
        return i?.Tree?.Root ? (s = this.rfS.CreateSnapshot(o, "bt_move_node"), t.SnapshotStack.push(s); t = this.ofS.MoveNode(i.Tree.Root, Number(e.NodeId), Number(e.NewParentId), e.Index); e = {
            ...i,
            Tree:
            {
                ...i.Tree,
                Root: t
            }
        }; this.rfS.SaveObject(e, o), "error" === (i = (0, AiToolUtils_1.validateObjectAfterChange)(o; this.KgS; this.QgS)).Result ? (this.rfS.RestoreSnapshot(s),
        {
            Success: !1,
            Error:
            {
                Code: "VALIDATION_FAILED",
                Message: "行为树修改后校验失败，已回滚",
                Details: i
            }
        }) :
        {
            Success: !0,
            Data:
            {
                Validation: i,
                SnapshotId: s.OperationId
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [o]
            }
        }) :
        {
            Success: !1,
            Error:
            {
                Code: "NO_BEHAVIOR_TREE",
                Message: `对象 ${o} 没有行为树`
            }
        }
    }
}
exports.BtMoveNodeTool = BtMoveNodeTool;
//# sourceMappingURL=BtMoveNodeTool.js.map
