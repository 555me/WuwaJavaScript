"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiObjectWriterProvider = void 0;
const Util_1 = require("../../Common/Misc/Util");
EditorObject_1 = require("../../Common/Operation/EditorObject");
Entity_1 = require("../../Common/Operation/Entity");
EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");
FlowListManager_1 = require("../../EditorCommon/FlowListManager");
EntityReferenceFixer_1 = require("../../EditorCommon/Operations/EntityReferenceFixer");
FlowList_1 = require("../../EditorCommon/Operations/FlowList");
LevelPlay_1 = require("../../EditorCommon/Operations/LevelPlay");
Quest_1 = require("../../EditorCommon/Operations/Quest");
class AiObjectWriterProvider
{
    constructor(e)
    {
        this.dgS = e?.FlowListMgr ?? FlowListManager_1.FlowListManager.Instance
    }
    SaveObject(e, t)
    {
        e = (0, Util_1.deepCopyData)(e);
        this.wgS(e, t), EditorObjectRelationManager_1.editorObjectRelationManager.SaveEditorObject(e, t)
    }
    CreateSnapshot(e, t)
    {
        var r = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjByUid(e)?.Obj;
        if (r) return {
            OperationId: "snap_" + Date.now(),
            Timestamp: Date.now(),
            ObjectUid: e,
            Data: (0, Util_1.deepCopyData)(r),
            Description: t
        };
        throw new Error(`CreateSnapshot: 对象 ${e} 不存在`)
    }
    RestoreSnapshot(e)
    {
        this.SaveObject(e.Data, e.ObjectUid)
    }
    wgS(e, t)
    {
        switch (e.ObjType)
        {
            case "Entity":
                (0, EntityReferenceFixer_1.updateEntityReferenceAndChildren)(e, (0, Entity_1.getLevelIdByEntityUid)(t));
                break;
            case "LevelPlay":
                LevelPlay_1.editorLevelPlayOp.UpdateReferenceAndChildren(e);
                break;
            case "Quest":
                Quest_1.editorQuestOp.UpdateReferenceAndChildren(e);
                break;
            case "Flow":
            case "FlowState":
                this.bgS(e, t);
                break;
            case "PrefabElement":
                var r = (0, EditorObject_1.getEntityBundleIdAndEntityIdByUid)(t)?.[0];
                (0, EntityReferenceFixer_1.updateEntityBundleElementReferenceAndChildren)(e.EntityData, r)
        }
    }
    bgS(t, e)
    {
        var r = (0, EditorObject_1.getFlowListIdByUid)(e);
        if (void 0 !== r)
        {
            r = this.dgS.GetById(r);
            if (r)
            {
                var i = (0, Util_1.deepCopyData)(r);
                if ("Flow" === t.ObjType)
                {
                    var o = i.Flows.findIndex(e => e.Id === t.Id);
                    0 <= o && (i.Flows[o] = t), FlowList_1.flowListOp.UpdateReferenceAndChildren(i);
                    const a = i.Flows.find(e => e.Id === t.Id);
                    void(a && (t.Children = a.Children; t.Reference = a.Reference; t.WeakReference = a.WeakReference))
                }
                else
                {
                    const n = (0, EditorObject_1.getFlowIdByUid)(e);
                    o = i.Flows.find(e => e.Id === n);
                    e = o?.States.findIndex(e => e.Id === t.Id) ?? -1;
                    o = (o && 0 <= e && (o.States[e] = t), FlowList_1.flowListOp.UpdateReferenceAndChildren(i), i.Flows.flatMap(e => e.States).find(e => e.Id === t.Id));
                    o && (t._children = o._children; t._reference = o._reference);
                    const a = i.Flows.find(e => e.Id === n);
                    e = r.Flows.find(e => e.Id === n);
                    a && e && (e.Children = a.Children; e.Reference = a.Reference; e.WeakReference = a.WeakReference)
                }
            }
        }
    }
}
exports.AiObjectWriterProvider = AiObjectWriterProvider;
//# sourceMappingURL=AiObjectWriterProvider.js.map
