"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiObjectReaderProvider = void 0;
const EditorObject_1 = require("../../Common/Operation/EditorObject");
BehaviorTreeFragmentManager_1 = require("../../EditorCommon/BehaviorTreeFragmentManager");
CommonBtManager_1 = require("../../EditorCommon/CommonBtManager");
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
        this.ugS = e?.QuestMgr ?? QuestManager_1.QuestManager.Instance;
        this.cgS = e?.LevelPlayMgr ?? LevelPlayManager_1.LevelPlayManager.Instance;
        this.dgS = e?.FlowListMgr ?? FlowListManager_1.FlowListManager.Instance;
        this.mgS = e?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.ggS = e?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.fgS = e?.BundleMgr ?? EntityBundleManager_1.EntityBundleManager.Instance;
        this.CgS = e?.BtFragmentMgr ?? BehaviorTreeFragmentManager_1.BehaviorTreeFragmentManager.Instance;
        this.ygS = e?.CommonBtMgr ?? CommonBtManager_1.CommonBtManager.Instance
    }
    GetRelationData(e)
    {
        return EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjByUid(e)
    }
    GetObjectData(e)
    {
        switch ((0, EditorObject_1.getEditorObjTypeByUid)(e))
        {
            case "Entity":
                return this.mgS.GetEntityDataByUid(e);
            case "Quest":
                return this.ugS.GetQuestByUid(e);
            case "LevelPlay":
                return this.cgS.GetLevelPlayByUid(e);
            case "Flow":
                return this.dgS.GetFlowByFlowUid(e);
            case "FlowState":
            {
                const [t, r, a] = (0, EditorObject_1.getFlowStateIdByUid)(e);
                return ((void 0 === t ? void 0 : this.dgS.GetById(t))?.Flows.find(e => e.Id === r))?.States.find(e => e.Id === a)
            }
            case "EntityTemplate":
                return this.ggS.GetTemplateByUid(e);
            case "Prefab":
                return this.fgS.GetBundle(parseInt((0, EditorObject_1.getIdByUid)(e)));
            case "PrefabElement":
            {
                const [i, n] = (0, EditorObject_1.getEntityBundleIdAndEntityIdByUid)(e) ?? [];
                return void 0 === i ? void 0 : this.fgS.GetDecompressedBundle(i)?.Entities.find(e => e.EntityData.Id === n)
            }
            case "BehaviorTreeFragment":
                return this.CgS.GetFragmentById(parseInt((0, EditorObject_1.getIdByUid)(e)));
            case "CommonBt":
                return this.ygS.GetCommonBtByUid(e);
            case void 0:
                return
        }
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
                return this.SgS(t);
            case "Quest":
                return this.MgS();
            case "LevelPlay":
                return this.EgS();
            case "Flow":
                return this.IgS();
            case "EntityTemplate":
                return this.TgS();
            case "Prefab":
                return this.RgS();
            case "BehaviorTreeFragment":
                return this.LgS();
            default:
                return []
        }
    }
    GetEntityTemplateById(e)
    {
        return this.ggS.GetTemplateById(e)
    }
    GetEntityTemplateByBpType(e)
    {
        return this.ggS.GetTemplateByBpType(e)
    }
    ListEntityTemplatesDetailed(e)
    {
        var t = this.ggS.GetAllTemplate();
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
    SgS(e)
    {
        var t = [];
        for (const i of void 0 !== e ? [e] : this.mgS.GetLevelIds())
        {
            var r = this.mgS.GetLevelDataManagerById(i);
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
    MgS()
    {
        return this.ugS.Quests.map(e =>
        {
            e = (0, EditorObject_1.genQuestUid)(e.Id);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    EgS()
    {
        return this.cgS.LevelPlays.map(e =>
        {
            e = (0, EditorObject_1.genLevelPlayUidByObj)(e);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    IgS()
    {
        var e = [];
        for (const r of this.dgS.FlowListItems)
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
    TgS()
    {
        return this.ggS.GetAllTemplate().map(e =>
        {
            e = (0, EditorObject_1.genEntityTemplateUid)(e.BlueprintType);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    RgS()
    {
        return this.fgS.GetAllBundle().map(e =>
        {
            e = (0, EditorObject_1.genPrefabUid)(e.PrefabId);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    LgS()
    {
        return this.CgS.FragmentItems.map(e =>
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
