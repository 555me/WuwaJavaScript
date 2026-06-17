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
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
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
        var t, e = this.Config;
        if (e.DungeonId && (this.Blackboard.DungeonId = e.DungeonId, this.Blackboard.ChangeDungeonIdNodeId =
                this.InnerNodeId), e.DisableOnline && this.L$t(!0), e.DisableTrackAnim &&
            LevelGeneralController_1.LevelGeneralController.CheckConditionNew(e.DisableTrackAnim.Condition,
                void 0, this.Context) && this.Blackboard?.AddTag(16, this.NodeId.toString()), e
            .DisableSkeletalAnimationCheck && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "a.Animation.AnimSeqSkeletonCheck false"), this.Config
            .LogicProgramSpecialProcess && this.Lam(!0), this.CustomUiConfig && this.AddTag(0), this
            .SilentAreaInfoViewConfig && this.Blackboard?.AddSilentShowInfo(this.NodeId, this
                .SilentAreaInfoViewConfig), this.ModifyTrackAreaTextConfig && this.Blackboard
            ?.AddModifyTrackAreaConfig(this.NodeId, this.ModifyTrackAreaTextConfig), e.CompositeTrackViewMode &&
            (this.Blackboard.TrackViewModel = e.CompositeTrackViewMode, this.AddTrackViewMode = !0), this
            .BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && (t = ModelManager_1.ModelManager
                .QuestNewModel, e.TidQuestAliasName && !StringUtils_1.StringUtils.IsEmpty(PublicUtil_1
                    .PublicUtil.GetConfigTextByKey(e.TidQuestAliasName)) && t.SetQuestStageName(this
                    .TreeConfigId, e.TidQuestAliasName), e.TidQuestAliasDesc && !StringUtils_1.StringUtils
                .IsEmpty(PublicUtil_1.PublicUtil.GetConfigTextByKey(e.TidQuestAliasDesc)) && t
                .SetQuestStageDesc(this.TreeConfigId, e.TidQuestAliasDesc), e = e.RewardConfig?.RewardId) && t
            .SetQuestStageReward(this.TreeConfigId, e), this.Config?.SpecialGamePlayConfig) {
            var i = this.Config.SpecialGamePlayConfig.Type;
            switch (i) {
                case IQuest_1.ESpecialGamePlayConfigType.Stalking:
                    SneakController_1.SneakController.StartSneaking();
                    break;
                case IQuest_1.ESpecialGamePlayConfigType.FreezeOnSight:
                    ControllerHolder_1.ControllerHolder.FreezeOnSightController.OpenFreezeOnSightGameplay();
                    break;
                case IQuest_1.ESpecialGamePlayConfigType.FirstPersonTurret:
                    ControllerHolder_1.ControllerHolder.FirstPersonTurretController.Start(this.Context);
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("World", 31, "未知特殊玩法类型", ["Type", i])
            }
        }
        this.Config?.SaveConfig && (this.Blackboard.RollbackPoint = this.NodeId), this.TrackLevelPlay && (
                ModelManager_1.ModelManager.GeneralLogicTreeModel.AddLevelPlayTrackBinding(this.NodeId, this
                    .TreeIncId, this.TrackLevelPlay.LevelPlayId), this.Blackboard?.AddTag(17, this.NodeId
                    .toString())), this.Config?.DisableSystemPrompt && 0 < this.Config.DisableSystemPrompt
            .length && this.ZVg(!0)
    }
    OnNodeDeActive(t) {
        var e;
        if (this.RemoveTag(0), this.Blackboard?.RemoveTag(16, this.NodeId.toString()), this
            .SilentAreaInfoViewConfig && this.Blackboard?.RemoveSilentShowInfo(this.NodeId), this
            .ModifyTrackAreaTextConfig && this.Blackboard?.RemoveModifyTrackAreaConfig(this.NodeId), this
            .BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && (e = ModelManager_1.ModelManager
                .QuestNewModel, this.Config.TidQuestAliasName && !StringUtils_1.StringUtils.IsEmpty(PublicUtil_1
                    .PublicUtil.GetConfigTextByKey(this.Config.TidQuestAliasName)) && e.SetQuestStageName(this
                    .TreeConfigId, ""), this.Config.TidQuestAliasDesc && !StringUtils_1.StringUtils.IsEmpty(
                    PublicUtil_1.PublicUtil.GetConfigTextByKey(this.Config.TidQuestAliasDesc)) && e
                .SetQuestStageDesc(this.TreeConfigId, ""), this.Config.RewardConfig?.RewardId) && e
            .SetQuestStageReward(this.TreeConfigId, 0), this.AddTrackViewMode && (this.Blackboard
                .TrackViewModel = "All"), this.Config.DungeonId && (0 !== this.Blackboard
                .ChangeDungeonIdNodeId ? this.Blackboard.ChangeDungeonIdNodeId === this.InnerNodeId && (this
                    .Blackboard.DungeonId = void 0, this.Blackboard.ChangeDungeonIdNodeId = 0) : this.Blackboard
                .DungeonId = void 0), this.Config?.SpecialGamePlayConfig) switch (this.Config
            .SpecialGamePlayConfig.Type) {
            case IQuest_1.ESpecialGamePlayConfigType.Stalking:
                SneakController_1.SneakController.EndSneaking();
                break;
            case IQuest_1.ESpecialGamePlayConfigType.FreezeOnSight:
                ControllerHolder_1.ControllerHolder.FreezeOnSightController.CloseFreezeOnSightGameplay();
                break;
            case IQuest_1.ESpecialGamePlayConfigType.FirstPersonTurret:
                ControllerHolder_1.ControllerHolder.FirstPersonTurretController.End()
        }
        this.Config.DisableOnline && this.L$t(!1), this.Config.DisableSkeletalAnimationCheck && UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "a.Animation.AnimSeqSkeletonCheck true"), this.Config.LogicProgramSpecialProcess && this.Lam(!
            1), this.TrackLevelPlay && (ModelManager_1.ModelManager.GeneralLogicTreeModel
                .RemoveLevelPlayTrackBinding(this.TreeIncId, this.TrackLevelPlay.LevelPlayId), this.Blackboard
                ?.RemoveTag(17, this.NodeId.toString())), this.Config?.DisableSystemPrompt && 0 < this.Config
            .DisableSystemPrompt.length && this.ZVg(!1), super.OnNodeDeActive(t)
    }
    Lam(t) {
        for (const i of this.Config.LogicProgramSpecialProcess.SpecialProcessList)
            if (i.Type === IQuest_1.ELogicProgramSpecialProcess.DisableURO) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 35, "程序特殊处理节点", ["Ids", i.EntityIds]);
                for (const s of i.EntityIds) {
                    var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)
                        ?.Entity;
                    e?.Valid ? (e = e.GetComponent(49), t ? e?.StartForceDisableAnimOptimization(0, !1) : e
                            ?.CancelForceDisableAnimOptimization(0)) : t && AnimController_1.AnimController
                        .CacheForceDisableAnimOptimization(s)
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
        for (const e of this.Config.DisableSystemPrompt) e.Type === IQuest_1.ESystemPromptType.AreaName && (
                ModelManager_1.ModelManager.AreaModel.SetEnableAreaNamePrompt(t), Log_1.Log.CheckDebug()) &&
            Log_1.Log.Debug("Temp", 31, "屏蔽地区弹窗", ["Disable", t])
    }
}
exports.LogicNodeBase = LogicNodeBase;
//# sourceMappingURL=LogicNodeBase.js.map
