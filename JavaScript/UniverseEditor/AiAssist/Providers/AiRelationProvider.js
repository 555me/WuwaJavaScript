"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiRelationProvider = void 0;
const EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");

function convertRelation(e)
{
    return 1 & e ? "parent" : 2 & e ? "child" : 32 & e ? "strong_reference" : 64 & e ? "strong_referenced_by" : 8 & e ? "referenced_by" : "reference"
}

function convertChainNode(e)
{
    return {
        Uid: e.Data.Uid,
        ObjectType: e.Data.Obj.ObjType,
        DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e.Data.Uid),
        Children: e.Next?.map(convertChainNode)
    }
}
class AiRelationProvider
{
    GetRefs(n, o; a = 1, i)
    {
        var e = new Map;
        if (i)
            for (const r of i) e.set(r, a);
        var t = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjRefs(n, o, [], e);
        const c = [];
        return t.forEach((e, t) =>
        {
            if (!i || i.includes(t))
                for (const r of e) r.Uid !== n && c.push(
                {
                    Uid: r.Uid,
                    ObjectType: r.Obj.ObjType,
                    DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(r.Uid),
                    Relation: convertRelation(o),
                    Depth: a
                })
        }), c
    }
    GetRefChains(e, t)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjRefChains(e, t).map(convertChainNode)
    }
    GetParents(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjParentUid(e)
    }
    GetChildren(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjByUid(e)?.Children?.map(e => e.Uid) ?? []
    }
    GetOwner(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjOwnerUid(e)
    }
}
exports.AiRelationProvider = AiRelationProvider;
//# sourceMappingURL=AiRelationProvider.js.map
