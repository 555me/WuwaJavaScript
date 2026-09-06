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
        this.gnS = e?.QuestMgr ?? QuestManager_1.QuestManager.Instance;
        this.fnS = e?.LevelPlayMgr ?? LevelPlayManager_1.LevelPlayManager.Instance;
        this.CnS = e?.FlowListMgr ?? FlowListManager_1.FlowListManager.Instance;
        this.pnS = e?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.vnS = e?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.ynS = e?.BundleMgr ?? EntityBundleManager_1.EntityBundleManager.Instance;
        this.SnS = e?.BtFragmentMgr ?? BehaviorTreeFragmentManager_1.BehaviorTreeFragmentManager.Instance;
        this.InS = e?.CommonBtMgr ?? CommonBtManager_1.CommonBtManager.Instance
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
                return this.pnS.GetEntityDataByUid(e);
            case "Quest":
                return this.gnS.GetQuestByUid(e);
            case "LevelPlay":
                return this.fnS.GetLevelPlayByUid(e);
            case "Flow":
                return this.CnS.GetFlowByFlowUid(e);
            case "FlowState":
            {
                const [t, r, a] = (0, EditorObject_1.getFlowStateIdByUid)(e);
                return ((void 0 === t ? void 0 : this.CnS.GetById(t))?.Flows.find(e => e.Id === r))?.States.find(e => e.Id === a)
            }
            case "EntityTemplate":
                return this.vnS.GetTemplateByUid(e);
            case "Prefab":
                return this.ynS.GetBundle(parseInt((0, EditorObject_1.getIdByUid)(e)));
            case "BehaviorTreeFragment":
                return this.SnS.GetFragmentById(parseInt((0, EditorObject_1.getIdByUid)(e)));
            case "CommonBt":
                return this.InS.GetCommonBtByUid(e);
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
        if (e) return e
    }
    ListObjects(e, t)
    {
        switch (e)
        {
            case "Entity":
                return this.TnS(t);
            case "Quest":
                return this.RnS();
            case "LevelPlay":
                return this.LnS();
            case "Flow":
                return this.wnS();
            case "EntityTemplate":
                return this.bnS();
            case "Prefab":
                return this.PnS();
            case "BehaviorTreeFragment":
                return this.DnS();
            default:
                return []
        }
    }
    GetEntityTemplateById(e)
    {
        return this.vnS.GetTemplateById(e)
    }
    GetEntityTemplateByBpType(e)
    {
        return this.vnS.GetTemplateByBpType(e)
    }
    ListEntityTemplatesDetailed(e)
    {
        var t = this.vnS.GetAllTemplate();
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
    TnS(e)
    {
        var t = [];
        for (const i of void 0 !== e ? [e] : this.pnS.GetLevelIds())
        {
            var r = this.pnS.GetLevelDataManagerById(i);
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
    RnS()
    {
        return this.gnS.Quests.map(e =>
        {
            e = (0, EditorObject_1.genQuestUid)(e.Id);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    LnS()
    {
        return this.fnS.LevelPlays.map(e =>
        {
            e = (0, EditorObject_1.genLevelPlayUid)(e.LevelId, e.Id);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    wnS()
    {
        var e = [];
        for (const r of this.CnS.FlowListItems)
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
    bnS()
    {
        return this.vnS.GetAllTemplate().map(e =>
        {
            e = (0, EditorObject_1.genEntityTemplateUid)(e.BlueprintType);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    PnS()
    {
        return this.ynS.GetAllBundle().map(e =>
        {
            e = (0, EditorObject_1.genPrefabUid)(e.PrefabId);
            return {
                Uid: e,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e)
            }
        })
    }
    DnS()
    {
        return this.SnS.FragmentItems.map(e =>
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
