"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiObjectCreatorProvider = void 0;
const Util_1 = require("../../Common/Misc/Util");
EditorObject_1 = require("../../Common/Operation/EditorObject");
BehaviorTreeFragmentManager_1 = require("../../EditorCommon/BehaviorTreeFragmentManager");
EntityBundleManager_1 = require("../../EditorCommon/EntityBundleManager");
EntityTemplateManager_1 = require("../../EditorCommon/EntityTemplateManager");
FlowListManager_1 = require("../../EditorCommon/FlowListManager");
LevelDataManager_1 = require("../../EditorCommon/LevelDataManager");
LevelPlayManager_1 = require("../../EditorCommon/LevelPlayManager");
EntityIdGeneratorHub_1 = require("../../EditorCommon/Operations/EntityIdGeneratorHub");
Flow_1 = require("../../EditorCommon/Operations/Flow");
QuestManager_1 = require("../../EditorCommon/QuestManager");
class AiObjectCreatorProvider
{
    constructor(e)
    {
        this.zpS = e?.QuestMgr ?? QuestManager_1.QuestManager.Instance;
        this.JpS = e?.LevelPlayMgr ?? LevelPlayManager_1.LevelPlayManager.Instance;
        this.ZpS = e?.FlowListMgr ?? FlowListManager_1.FlowListManager.Instance;
        this.evS = e?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.tvS = e?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.ivS = e?.BundleMgr ?? EntityBundleManager_1.EntityBundleManager.Instance;
        this.rvS = e?.BtFragmentMgr ?? BehaviorTreeFragmentManager_1.BehaviorTreeFragmentManager.Instance;
        this.ovS = e?.EntityIdGenHub ?? EntityIdGeneratorHub_1.EntityIdGeneratorHub.Instance
    }
    CreateQuest(e, t)
    {
        var r = this.zpS.GetQuestListItemByPath(e);
        r = r ? (0, Util_1.deepCopyData)(r.QuestList) :
        {
            Quests: []
        };
        if (r.Quests.some(e => e.Id === t.Id)) throw new Error(`CreateQuest: 任务 ${t.Id} 已存在于 ` + e);
        return r.Quests.push(t);
        this.zpS.SaveQuestList(r, e),
        {
            Uid: (0, EditorObject_1.genQuestUid)(t.Id),
            Id: t.Id
        }
    }
    CreateLevelPlay(e, t)
    {
        var r = this.JpS.GetLevelPlayListItemByPath(e);
        r = r ? (0, Util_1.deepCopyData)(r.PlayList) :
        {
            LevelPlays: []
        };
        if (r.LevelPlays.some(e => e.Id === t.Id)) throw new Error(`CreateLevelPlay: 玩法 ${t.Id} 已存在于 ` + e);
        return r.LevelPlays.push(t);
        this.JpS.SaveLevelPlayList(r, e),
        {
            Uid: (0, EditorObject_1.genLevelPlayUidByObj)(t),
            Id: t.Id
        }
    }
    CreateEntityTemplate(e, t)
    {
        t = void 0 !== t ? this.tvS.GetTemplateById(t)?.BlueprintType : void 0;
        e = this.tvS.AddTemplateBySourceId(e, t);
        return {
            Uid: (0, EditorObject_1.genEntityTemplateUid)(e.BlueprintType),
            Template: e
        }
    }
    CreateEntity(e, t, r)
    {
        var i = this.evS.GetLevelDataManagerById(e);
        if (i) return i.AddEntityData(t.Id, t, r),
        {
            Uid: (0, EditorObject_1.genEntityUid)(e, t.Id),
            EntityId: t.Id
        };
        throw new Error(`CreateEntity: 地图 ${e} 不存在`)
    }
    GenEntityId(e)
    {
        return this.ovS.GenOneByLevel(e)
    }
    GenEntityComponentsData(e, t)
    {
        return this.tvS.GenTemplateComponentsDataOnAdded(e, t)
    }
    GenEntityPath(e, t, r)
    {
        return (0, LevelDataManager_1.getEntityPathByIdAndName)(e, t, r)
    }
    QueryEntityNameNumberInLevel(e, t)
    {
        t = this.evS.GetLevelDataManagerById(t);
        if (!t) return 1;
        var r = this.tvS.GetClassNameByBpType(e);
        if (!r) return 1;
        var t = t.GetAllEntitiesByBlueprintType(e);
        i = new Set;
        for (const n of t)
        {
            let e = n.Name;
            var a = n.Name.indexOf(r);
            a = (e = 0 <= a ? n.Name.substring(a + r.length) : e).match(/(?<id>\d+)/g);
            let t = 1;
            a && (t = parseInt(a[a.length - 1])), i.add(t)
        }
        if (0 === i.size) return 1;
        var e = Array.from(i).sort((e, t) => e - t);
        t = e[0];
        o = e[e.length - 1];
        for (let e = t; e < o; e++)
            if (!i.has(e)) return e;
        return o + 1
    }
    CreateFlowList(e)
    {
        var t = this.ZpS.Create();
        return this.ZpS.GenNewFlowListFile(e, t),
        {
            Uid: (0, EditorObject_1.genFlowUid)(t.Id, 0),
            FlowList: t
        }
    }
    CreateFlow(e)
    {
        var t = this.ZpS.GetById(e);
        if (!t) throw new Error(`CreateFlow: 流程列表 ${e} 不存在`);
        var r;
        i = this.ZpS.GetPathById(e);
        if (i) return r = this.ZpS.CreateFlow(t), t.Flows.push(r);
        this.ZpS.Save(t, i),
        {
            Uid: (0, EditorObject_1.genFlowUid)(e, r.Id),
            Flow: r
        };
        throw new Error(`CreateFlow: 流程列表 ${e} 路径不存在`)
    }
    CreateFlowState(e, t)
    {
        if (!Number.isFinite(e) || e <= 0) throw new Error("CreateFlowState: flowListId 非法：" + e);
        if (!Number.isFinite(t) || t <= 0) throw new Error(`CreateFlowState: flowId 非法：${t}（必须 > 0，即指向具体的 Flow）`);
        var r = this.ZpS.GetById(e);
        if (!r) throw new Error(`CreateFlowState: 流程列表 ${e} 不存在`);
        var i = r.Flows.find(e => e.Id === t);
        if (!i) throw new Error(`CreateFlowState: 流程 ${t} 不存在于流程列表 ` + e);
        var a;
        o = this.ZpS.GetPathById(e);
        if (o) return a = Flow_1.editorFlowOp.CreateState(i), i.States.push(a);
        this.ZpS.Save(r, o),
        {
            Uid: (0, EditorObject_1.genFlowStateUid)(e, t, a.Id),
            State: a
        };
        throw new Error(`CreateFlowState: 流程列表 ${e} 路径不存在`)
    }
    CreateEntityBundle(e)
    {
        e = this.ivS.GenBundle(e);
        return {
            Uid: (0, EditorObject_1.genPrefabUid)(e.PrefabId),
            Bundle: e
        }
    }
    CreateBehaviorTreeFragment(e, t)
    {
        t = this.rvS.CreateDefaultFragment(t);
        return this.rvS.Add(t, e),
        {
            Uid: (0, EditorObject_1.genBehaviorTreeFragmentUid)(t.Id),
            Fragment: t
        }
    }
}
exports.AiObjectCreatorProvider = AiObjectCreatorProvider;
//# sourceMappingURL=AiObjectCreatorProvider.js.map
