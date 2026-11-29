"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiObjectReaderProvider = void 0;
const EditorObject_1 = require("../../Common/Operation/EditorObject");
BehaviorTreeFragmentManager_1 = require("../../EditorCommon/BehaviorTreeFragmentManager");
EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");
EntityBundleManager_1 = require("../../EditorCommon/EntityBundleManager");
EntityTemplateManager_1 = require("../../EditorCommon/EntityTemplateManager");
FlowListManager_1 = require("../../EditorCommon/FlowListManager");
LevelDataManager_1 = require("../../EditorCommon/LevelDataManager");
LevelPlayManager_1 = require("../../EditorCommon/LevelPlayManager");
QuestManager_1 = require("../../EditorCommon/QuestManager");
class AiObjectReaderProvider
{
    constructor(e)
    {
        this.zpS = e?.QuestMgr ?? QuestManager_1.QuestManager.Instance;
        this.JpS = e?.LevelPlayMgr ?? LevelPlayManager_1.LevelPlayManager.Instance;
        this.ZpS = e?.FlowListMgr ?? FlowListManager_1.FlowListManager.Instance;
        this.evS = e?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.tvS = e?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.ivS = e?.BundleMgr ?? EntityBundleManager_1.EntityBundleManager.Instance;
        this.rvS = e?.BtFragmentMgr ?? BehaviorTreeFragmentManager_1.BehaviorTreeFragmentManager.Instance
    }
    GetRelationData(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjByUid(e)
    }
    GetObjectData(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjectDataByUid(e)
    }
    GetDisplayName(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
    }
    GetObjectType(e)
    {
        return (0, EditorObject_1.getEditorObjTypeByUid)(e)
    }
    GetFilePath(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjFilePath(e)
    }
    GetSchemeType(e)
    {
        e = (0, EditorObject_1.getEditorObjTypeByUid)(e);
        if (e) return "PrefabElement" === e ? "Entity" : e
    }
    ListObjects(e, t)
    {
        switch (e)
        {
            case "Entity":
                return this.avS(t);
            case "Quest":
                return this.hvS();
            case "LevelPlay":
                return this.lvS();
            case "Flow":
                return this._vS();
            case "EntityTemplate":
                return this.uvS();
            case "Prefab":
                return this.cvS();
            case "BehaviorTreeFragment":
                return this.dvS();
            default:
                return []
        }
    }
    GetEntityTemplateById(e)
    {
        return this.tvS.GetTemplateById(e)
    }
    GetEntityTemplateByBpType(e)
    {
        return this.tvS.GetTemplateByBpType(e)
    }
    ListEntityTemplatesDetailed(e)
    {
        var t = this.tvS.GetAllTemplate();
        r = e ? e.toLowerCase() : void 0;
        a = [];
        for (const i of t) r && !i.Name.toLowerCase().includes(r) && !i.BlueprintType.toLowerCase().includes(r) || a.push(
        {
            TemplateId: i.Id,
            Name: i.Name,
            BlueprintType: i.BlueprintType,
            EntityType: i.EntityType
        });
        return a
    }
    avS(e)
    {
        var t = [];
        for (const i of void 0 !== e ? [e] : this.evS.GetLevelIds())
        {
            var r = this.evS.GetLevelDataManagerById(i);
            if (r)
                for (var [a] of r.EntityRecordMap)
                {
                    a = (0, EditorObject_1.genEntityUid)(i, a);
                    t.push(
                    {
                        Uid: a,
                        DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(a)
                    })
                }
        }
        return t
    }
    hvS()
    {
        return this.zpS.Quests.map(e =>
        {
            e = (0, EditorObject_1.genQuestUid)(e.Id);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    lvS()
    {
        return this.JpS.LevelPlays.map(e =>
        {
            e = (0, EditorObject_1.genLevelPlayUidByObj)(e);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    _vS()
    {
        var e = [];
        for (const r of this.ZpS.FlowListItems)
            for (const a of r.FlowList.Flows)
            {
                var t = (0, EditorObject_1.genFlowUid)(r.FlowList.Id, a.Id);
                e.push(
                {
                    Uid: t,
                    DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(t)
                })
            }
        return e
    }
    uvS()
    {
        return this.tvS.GetAllTemplate().map(e =>
        {
            e = (0, EditorObject_1.genEntityTemplateUid)(e.BlueprintType);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    cvS()
    {
        return this.ivS.GetAllBundle().map(e =>
        {
            e = (0, EditorObject_1.genPrefabUid)(e.PrefabId);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    dvS()
    {
        return this.rvS.FragmentItems.map(e =>
        {
            e = (0, EditorObject_1.genBehaviorTreeFragmentUid)(e.Fragment.Id);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
}
exports.AiObjectReaderProvider = AiObjectReaderProvider;
//# sourceMappingURL=AiObjectReaderProvider.js.map
