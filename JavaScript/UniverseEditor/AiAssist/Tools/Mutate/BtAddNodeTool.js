"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BtAddNodeTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class BtAddNodeTool
{
    constructor(e, t, s, o)
    {
        this.KgS = e;
        this.rfS = t;
        this.ofS = s;
        this.QgS = o;
        this.Definition = {
            Name: "bt_add_node",
            Description: "向行为树添加节点",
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
                    ParentNodeId:
                    {
                        Type: "number",
                        Description: "父节点 ID"
                    },
                    NodeType:
                    {
                        Type: "string",
                        Description: "节点类型"
                    }
                },
                Required: ["Uid", "ParentNodeId", "NodeType"]
            },
            Returns:
            {
                Type: "object",
                Description: "新增节点结果"
            }
        }
    }
    Execute(e, t)
    {
        var s;
        o = String(e.Uid ?? "");
        i = this.KgS.GetObjectData(o);
        return i?.Tree?.Root ? (s = this.rfS.CreateSnapshot(o, "bt_add_node"), t.SnapshotStack.push(s); t = this.ofS.AddNode(i.Tree.Root, Number(e.ParentNodeId), String(e.NodeType), e.Index, e.NodeConfig); e = {
            ...i,
            Tree:
            {
                ...i.Tree,
                Root: t.NewRoot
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
                NewNodeId: t.NewNodeId,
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
exports.BtAddNodeTool = BtAddNodeTool;
//# sourceMappingURL=BtAddNodeTool.js.map
