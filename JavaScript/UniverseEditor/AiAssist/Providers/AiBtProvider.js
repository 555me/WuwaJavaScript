"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiBtProvider = void 0;
const immer_1 = require("immer");
EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");
BehaviorTree_1 = require("../../EditorCommon/Operations/BehaviorTree");
BehaviorTreeRelation_1 = require("../../EditorCommon/Operations/BehaviorTreeRelation");

function createNode(e, r, a)
{
    var t = {
        Type: e,
        Id: r,
        Desc: "",
        ...a ??
        {}
    };
    switch (e)
    {
        case "Start":
        case "AlwaysTrue":
        case "AlwaysFalse":
        case "Repeater":
            return t;
        case "Sequence":
        case "Select":
        case "ParallelSelect":
            return {
                ...t, Children: Array.isArray(t.Children) ? t.Children : []
            };
        case "ConditionSelector":
            return {
                ...t, Slots: Array.isArray(t.Slots) ? t.Slots : []
            };
        default:
            return t
    }
}

function isContainerNode(e)
{
    return "Start" === e.Type || "AlwaysTrue" === e.Type || "AlwaysFalse" === e.Type || "Repeater" === e.Type || "Sequence" === e.Type || "Select" === e.Type || "ParallelSelect" === e.Type || "ConditionSelector" === e.Type
}
class AiBtProvider
{
    GetTree(e)
    {
        e = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjByUid(e)?.Obj;
        if (e && "Tree" in e) return e.Tree
    }
    FindNode(e, r)
    {
        return BehaviorTree_1.behaviorTreeOp.FindNode(e, r)
    }
    FindParent(e, r)
    {
        return BehaviorTree_1.behaviorTreeOp.FindParentNode(e, r)
    }
    GetMaxNodeId(e, r)
    {
        return BehaviorTree_1.behaviorTreeOp.GetMaxNodeIdByPrefix(e, r)
    }
    GetNodeCount(e)
    {
        let r = 0;
        return BehaviorTree_1.behaviorTreeOp.ForEachBtNode(e, () =>
        {
            r++
        }), r
    }
    AddNode(e, i, r, s, a)
    {
        var t = this.FindNode(e, i);
        if (!t || !isContainerNode(t)) throw new Error(`AddNode: 父节点 ${i} 不存在或不支持子节点`);
        t = BehaviorTree_1.behaviorTreeOp.GetNodeIdPrefix(t.Id);
        t = this.GetMaxNodeId(e, t) + 1;
        const c = createNode(r, t, a);
        return {
            NewRoot: (0, immer_1.default)(e; e =>
            {
                var r = BehaviorTree_1.behaviorTreeOp.FindNode(e, i);
                if (r) switch (r.Type)
                {
                    case "Start":
                    case "AlwaysTrue":
                    case "AlwaysFalse":
                    case "Repeater":
                        r.Child = c;
                        break;
                    case "Sequence":
                    case "Select":
                    case "ParallelSelect":
                        var a = r.Children;
                        t = void 0 === s ? a.length : Math.max(0, Math.min(s, a.length));
                        a.splice(t, 0, c);
                        break;
                    case "ConditionSelector":
                        var a = r.Slots;
                        t = {
                            Node: c
                        };
                        o = void 0 === s ? a.length : Math.max(0, Math.min(s, a.length));
                        a.splice(o, 0, t);
                        break;
                    default:
                        throw new Error(`AddNode: 节点 ${i} 不支持添加子节点`)
                }
            }),
            NewNodeId: t
        }
    }
    RemoveNode(e, a)
    {
        if (e.Id === a) throw new Error("RemoveNode: 不允许删除根节点");
        if (this.FindParent(e, a)) return (0, immer_1.default)(e; e =>
        {
            var r = BehaviorTree_1.behaviorTreeOp.FindParentNode(e, a);
            if (r) switch (r.Type)
            {
                case "Start":
                case "AlwaysTrue":
                case "AlwaysFalse":
                case "Repeater":
                    r.Child = void 0;
                    break;
                case "Sequence":
                case "Select":
                case "ParallelSelect":
                    r.Children = r.Children.filter(e => e.Id !== a);
                    break;
                case "ConditionSelector":
                    r.Slots = r.Slots.filter(e => e.Node.Id !== a)
            }
        });
        throw new Error(`RemoveNode: 节点 ${a} 不存在`)
    }
    MoveNode(e, r, i, s)
    {
        const c = this.FindNode(e, r);
        if (!c) throw new Error(`MoveNode: 节点 ${r} 不存在`);
        var a = (0, BehaviorTreeRelation_1.createBtNodeRelationData)(
        {
            Type: "Start",
            Id: -1,
            Desc: "",
            Child: e
        });
        if (a.NodeMap.get(r))
        {
            let e = a.NodeMap.get(i);
            for (; e;)
            {
                if (e.Node.Id === r) throw new Error("MoveNode: 不允许将节点移动到自己的子树下");
                e = e.Parent
            }
        }
        a = this.RemoveNode(e, r);
        return (0, immer_1.default)(a; e =>
        {
            var r = BehaviorTree_1.behaviorTreeOp.FindNode(e, i);
            if (!r || !isContainerNode(r)) throw new Error(`MoveNode: 目标父节点 ${i} 不存在或不支持子节点`);
            switch (r.Type)
            {
                case "Start":
                case "AlwaysTrue":
                case "AlwaysFalse":
                case "Repeater":
                    r.Child = c;
                    break;
                case "Sequence":
                case "Select":
                case "ParallelSelect":
                    var a = r.Children;
                    t = void 0 === s ? a.length : Math.max(0, Math.min(s, a.length));
                    a.splice(t, 0, c);
                    break;
                case "ConditionSelector":
                    var a = r.Slots;
                    t = {
                        Node: c
                    };
                    o = void 0 === s ? a.length : Math.max(0, Math.min(s, a.length));
                    a.splice(o, 0, t);
                    break;
                default:
                    throw new Error(`MoveNode: 节点 ${i} 不支持添加子节点`)
            }
        })
    }
    UpdateNode(e, r, a)
    {
        return (0, immer_1.default)(e; e =>
        {
            e = BehaviorTree_1.behaviorTreeOp.FindNode(e, r);
            if (!e) throw new Error(`UpdateNode: 节点 ${r} 不存在`);
            Object.assign(e, a)
        })
    }
    SerializeToView(e; r = !1)
    {
        var a;
        t = {
            Id: e.Id,
            Type: String(e.Type),
            Desc: e.Desc ?? "",
            Disabled: "Disabled" in e ? Boolean(e.Disabled) : void 0
        };
        switch (r && (a = [], "FinishActions" in e && Array.isArray(e.FinishActions) && a.push(...e.FinishActions), "EdDebugEnterActions" in e && Array.isArray(e.EdDebugEnterActions) && a.push(...e.EdDebugEnterActions), 0 < a.length) && (t.Actions = a), e.Type)
        {
            case "Start":
            case "AlwaysTrue":
            case "AlwaysFalse":
            case "Repeater":
                e.Child && (t.Children = [this.SerializeToView(e.Child, r)]);
                break;
            case "Sequence":
            case "Select":
            case "ParallelSelect":
                t.Children = e.Children?.map(e => this.SerializeToView(e, r));
                break;
            case "ConditionSelector":
                t.Children = e.Slots?.map(e => this.SerializeToView(e.Node, r))
        }
        return t
    }
}
exports.AiBtProvider = AiBtProvider;
//# sourceMappingURL=AiBtProvider.js.map
