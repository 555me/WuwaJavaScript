"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiObjectDeleterProvider = void 0;
const EditorObjectUid_1 = require("../../Common/Operation/EditorObjectUid");
BehaviorTreeFragmentManager_1 = require("../../EditorCommon/BehaviorTreeFragmentManager");
EntityBundleManager_1 = require("../../EditorCommon/EntityBundleManager");
EntityTemplateManager_1 = require("../../EditorCommon/EntityTemplateManager");
FlowListManager_1 = require("../../EditorCommon/FlowListManager");
LevelDataManager_1 = require("../../EditorCommon/LevelDataManager");
LevelPlayManager_1 = require("../../EditorCommon/LevelPlayManager");
Flow_1 = require("../../EditorCommon/Operations/Flow");
FlowList_1 = require("../../EditorCommon/Operations/FlowList");
QuestManager_1 = require("../../EditorCommon/QuestManager");
AiUeObjectDeleterProvider_1 = require("./AiUeObjectDeleterProvider");
class AiObjectDeleterProvider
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
        this.vgS = e?.UeObjectDeleterService ?? new AiUeObjectDeleterProvider_1.AiUeObjectDeleterProvider
    }
    DeleteEntity(e, t)
    {
        var r = this.mgS.GetLevelDataManagerById(e);
        if (!r) throw new Error(`DeleteEntity: 地图 ${e} 不存在`);
        e = r.GetEntityData(t);
        r.RemoveEntityData(t), e && this.vgS.DestroyEntityActor(e)
    }
    DeleteEntityTemplate(e)
    {
        if (!e) throw new Error("DeleteEntityTemplate: blueprintType 非法：" + e);
        this.ggS.DeleteTemplate(e)
    }
    DeleteQuest(e)
    {
        this.ugS.RemoveQuestNotIncludeRefs(e, !0)
    }
    DeleteLevelPlay(e)
    {
        this.cgS.RemoveLevelPlayNotIncludeRefs(e, !0)
    }
    DeleteFlowList(e)
    {
        if (!this.dgS.GetById(e)) throw new Error(`DeleteFlowList: 流程列表 ${e} 不存在`);
        this.dgS.RemoveFlowList(e)
    }
    DeleteFlow(e, t)
    {
        var r = this.dgS.GetById(e);
        if (!r) throw new Error(`DeleteFlow: 流程列表 ${e} 不存在`);
        if (!r.Flows.find(e => e.Id === t)) throw new Error(`DeleteFlow: 流程 ${t} 不存在于流程列表 ` + e);
        this.dgS.RemoveFlowInfoNotIncludeRefs((0, EditorObjectUid_1.genFlowUid)(e, t))
    }
    DeleteFlowState(e, t, r)
    {
        var i = this.dgS.GetById(e);
        if (!i) throw new Error(`DeleteFlowState: 流程列表 ${e} 不存在`);
        var o = i.Flows.find(e => e.Id === t);
        if (!o) throw new Error(`DeleteFlowState: 流程 ${t} 不存在于流程列表 ` + e);
        var a = this.dgS.GetPathById(e);
        if (!a) throw new Error(`DeleteFlowState: 流程列表 ${e} 路径不存在`);
        if (!Flow_1.editorFlowOp.RemoveState(o, r)) throw new Error(`DeleteFlowState: 状态 ${r} 不存在于流程 ` + t);
        FlowList_1.flowListOp.UpdateReferenceAndChildren(i);
        this.dgS.Save(i, a)
    }
    DeleteEntityBundle(e)
    {
        this.fgS.RemoveBundle(e)
    }
    DeleteBehaviorTreeFragment(e)
    {
        var t = this.CgS.GetPathById(e);
        if (!t) throw new Error(`DeleteBehaviorTreeFragment: 行为树片段 ${e} 不存在`);
        this.CgS.Remove(t)
    }
}
exports.AiObjectDeleterProvider = AiObjectDeleterProvider;
//# sourceMappingURL=AiObjectDeleterProvider.js.map
