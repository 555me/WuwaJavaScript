"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LogicNodeBase = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    GlobalData_1 = require("../../../../GlobalData"),
    LevelGeneralController_1 = require("../../../../LevelGamePlay/LevelGeneralController"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SneakController_1 = require("../../../../World/Controller/SneakController"),
    AnimController_1 = require("../../../Anim/AnimController"),
    BehaviorNodeBase_1 = require("../BehaviorNodeBase");
class LogicNodeBase extends BehaviorNodeBase_1.BehaviorNodeBase {
    constructor() {
        super(...arguments), this.NodeType = void 0, this.Config = void 0, this.AddTrackViewMode = !1
    }
    get CustomUiConfig() {
        return this.Config?.UIConfig
    }
    get SilentAreaInfoViewConfig() {
        return this.Config?.InformationView?.InformationView
    }
    get ModifyTrackAreaTextConfig() {
        return this.Config?.ModifyTrackAreaText
    }
    get TrackLevelPlay() {
        if ("LevelPlay" === this.TrackTarget?.TrackType.Type) return this.TrackTarget.TrackType
    }
    OnCreate(t) {
        return this.Config = t, this.TrackTarget = t.UIConfig?.TrackTarget, !0
    }
    OnNodeActive() {
        var t, i = this.Config;
        i.DungeonId && (this.Blackboard.DungeonId = i.DungeonId, this.Blackboard.ChangeDungeonIdNodeId = this.InnerNodeId), i.DisableOnline && this.L$t(!0), i.DisableTrackAnim && LevelGeneralController_1.LevelGeneralController.CheckConditionNew(i.DisableTrackAnim.Condition, void 0, this.Context) && this.Blackboard?.AddTag(16, this.NodeId.toString()), i.DisableSkeletalAnimationCheck && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.Animation.AnimSeqSkeletonCheck false"), this.Config.LogicProgramSpecialProcess && this.Lam(!0), this.CustomUiConfig && this.AddTag(0), this.SilentAreaInfoViewConfig && this.Blackboard?.AddSilentShowInfo(this.NodeId, this.SilentAreaInfoViewConfig), this.ModifyTrackAreaTextConfig && this.Blackboard?.AddModifyTrackAreaConfig(this.NodeId, this.ModifyTrackAreaTextConfig), i.CompositeTrackViewMode && (this.Blackboard.TrackViewModel = i.CompositeTrackViewMode, this.AddTrackViewMode = !0), this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && (t = ModelManager_1.ModelManager.QuestNewModel, i.TidQuestAliasName && !StringUtils_1.StringUtils.IsEmpty(PublicUtil_1.PublicUtil.GetConfigTextByKey(i.TidQuestAliasName)) && t.SetQuestStageName(this.TreeConfigId, i.TidQuestAliasName), i.TidQuestAliasDesc && !StringUtils_1.StringUtils.IsEmpty(PublicUtil_1.PublicUtil.GetConfigTextByKey(i.TidQuestAliasDesc)) && t.SetQuestStageDesc(this.TreeConfigId, i.TidQuestAliasDesc), i = i.RewardConfig?.RewardId) && t.SetQuestStageReward(this.TreeConfigId, i), this.Config?.SpecialGamePlayConfig && SneakController_1.SneakController.StartSneaking(), this.Config?.SaveConfig && (this.Blackboard.RollbackPoint = this.NodeId), this.TrackLevelPlay && (ModelManager_1.ModelManager.GeneralLogicTreeModel.AddLevelPlayTrackBinding(this.NodeId, this.TreeIncId, this.TrackLevelPlay.LevelPlayId), this.Blackboard?.AddTag(17, this.NodeId.toString())), this.Config?.DisableSystemPrompt && 0 < this.Config.DisableSystemPrompt.length && this.ZVg(!0)
    }
    OnNodeDeActive(t) {
        var i;
        this.RemoveTag(0), this.Blackboard?.RemoveTag(16, this.NodeId.toString()), this.SilentAreaInfoViewConfig && this.Blackboard?.RemoveSilentShowInfo(this.NodeId), this.ModifyTrackAreaTextConfig && this.Blackboard?.RemoveModifyTrackAreaConfig(this.NodeId), this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && (i = ModelManager_1.ModelManager.QuestNewModel, this.Config.TidQuestAliasName && !StringUtils_1.StringUtils.IsEmpty(PublicUtil_1.PublicUtil.GetConfigTextByKey(this.Config.TidQuestAliasName)) && i.SetQuestStageName(this.TreeConfigId, ""), this.Config.TidQuestAliasDesc && !StringUtils_1.StringUtils.IsEmpty(PublicUtil_1.PublicUtil.GetConfigTextByKey(this.Config.TidQuestAliasDesc)) && i.SetQuestStageDesc(this.TreeConfigId, ""), this.Config.RewardConfig?.RewardId) && i.SetQuestStageReward(this.TreeConfigId, 0), this.AddTrackViewMode && (this.Blackboard.TrackViewModel = "All"), this.Config.DungeonId && (0 !== this.Blackboard.ChangeDungeonIdNodeId ? this.Blackboard.ChangeDungeonIdNodeId === this.InnerNodeId && (this.Blackboard.DungeonId = void 0, this.Blackboard.ChangeDungeonIdNodeId = 0) : this.Blackboard.DungeonId = void 0), this.Config?.SpecialGamePlayConfig && SneakController_1.SneakController.EndSneaking(), this.Config.DisableOnline && this.L$t(!1), this.Config.DisableSkeletalAnimationCheck && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.Animation.AnimSeqSkeletonCheck true"), this.Config.LogicProgramSpecialProcess && this.Lam(!1), this.TrackLevelPlay && (ModelManager_1.ModelManager.GeneralLogicTreeModel.RemoveLevelPlayTrackBinding(this.TreeIncId, this.TrackLevelPlay.LevelPlayId), this.Blackboard?.RemoveTag(17, this.NodeId.toString())), this.Config?.DisableSystemPrompt && 0 < this.Config.DisableSystemPrompt.length && this.ZVg(!1), super.OnNodeDeActive(t)
    }
    Lam(t) {
        for (const e of this.Config.LogicProgramSpecialProcess.SpecialProcessList)
            if (e.Type === IQuest_1.ELogicProgramSpecialProcess.DisableURO) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 35, "程序特殊处理节点", ["Ids", e.EntityIds]);
                for (const s of e.EntityIds) {
                    var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)?.Entity;
                    i?.Valid ? (i = i.GetComponent(49), t ? i?.StartForceDisableAnimOptimization(0, !1) : i?.CancelForceDisableAnimOptimization(0)) : t && AnimController_1.AnimController.CacheForceDisableAnimOptimization(s)
                }
            } t || AnimController_1.AnimController.ClearForceDisableAnimOptimizationCache()
    }
    L$t(t) {
        switch (this.BtType) {
            case Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest:
                ModelManager_1.ModelManager.OnlineModel.DisableOnline(0, t, this.TreeConfigId, this.NodeId);
                break;
            case Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay:
                ModelManager_1.ModelManager.OnlineModel.DisableOnline(1, t, this.TreeConfigId, this.NodeId)
        }
    }
    ZVg(t) {
        for (const i of this.Config.DisableSystemPrompt) i.Type === IQuest_1.ESystemPromptType.AreaName && (ModelManager_1.ModelManager.AreaModel.SetEnableAreaNamePrompt(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Temp", 31, "屏蔽地区弹窗", ["Disable", t])
    }
}
exports.LogicNodeBase = LogicNodeBase;
//# sourceMappingURL=LogicNodeBase.js.map