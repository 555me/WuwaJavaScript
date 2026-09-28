"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GeneralLogicTreeModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
MissionViewDefine_1 = require("../BattleUi/Views/MissionView/MissionViewDefine");
BaseBehaviorTree_1 = require("./BaseBehaviorTree/BaseBehaviorTree");
GeneralLogicTreeDefine_1 = require("./Define/GeneralLogicTreeDefine");
GeneralLogicTreeUtil_1 = require("./GeneralLogicTreeUtil");
class GeneralLogicTreeModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.dYt = void 0;
        this.CYt = void 0;
        this.c$1 = void 0;
        this.gYt = void 0;
        this.pKs = void 0;
        this.Vhg = void 0;
        this.fYt = void 0;
        this.IsWakeUp = !1;
        this.ExpressionOccupationTreeIncId = void 0;
        this.CountDownViewClosing = !1;
        this.DisableInput = !1;
        this.nno = 0;
        this.HistorySoarScore = 0;
        this.GuaranteeActionsWhenLogicTreeRemove = void 0;
        this.LevelPlayTrackBindingMap = void 0;
        this.CountDownTimerViewMap = void 0;
        this.CountDownTimerFuncMap = void 0
    }
    OnInit()
    {
        return this.dYt = BigInt(0);
        this.CYt = new Map;
        this.c$1 = new Map;
        this.gYt = new Map;
        this.fYt = new Map;
        this.pKs = new Map;
        this.GuaranteeActionsWhenLogicTreeRemove = new Map;
        this.LevelPlayTrackBindingMap = new Map;
        this.Vhg = new Map;
        this.CountDownTimerViewMap = new Map;
        this.CountDownTimerFuncMap = new Map, !0
    }
    OnLeaveLevel()
    {
        return this.pYt(), !0
    }
    OnChangeMode()
    {
        return this.pYt(), !0
    }
    pYt()
    {
        for (var [, e] of this.CYt) e.SetSleep(!0);
        this.IsWakeUp = !1
    }
    OnClear()
    {
        return this.CYt?.clear();
        this.CYt = void 0;
        this.gYt?.clear();
        this.gYt = void 0;
        this.fYt?.clear();
        this.fYt = void 0;
        this.c$1?.clear();
        this.c$1 = void 0;
        this.GuaranteeActionsWhenLogicTreeRemove?.clear();
        this.GuaranteeActionsWhenLogicTreeRemove = void 0;
        this.LevelPlayTrackBindingMap?.clear();
        this.LevelPlayTrackBindingMap = void 0;
        this.Vhg?.clear();
        this.Vhg = void 0;
        this.CountDownTimerViewMap?.clear();
        this.CountDownTimerViewMap = void 0;
        this.CountDownTimerFuncMap?.clear(), !(this.CountDownTimerFuncMap = void 0)
    }
    SetTimerUiOwnerId(e)
    {
        this.dYt = e
    }
    IsTimerUiOwner(e)
    {
        return this.dYt === e
    }
    CreateBehaviorTree(i)
    {
        var t = MathUtils_1.MathUtils.LongToBigInt(i.C9n);
        let r = this.CYt.get(t);
        if (r) return r.Recover(i), r;
        let o = !this.IsWakeUp;
        switch (i.hps)
        {
            case Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall:
            case Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest:
                var n = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i.sEs);
                n ? (s = n.IsHideInTaskList || 11 === n.Type; r = new BaseBehaviorTree_1.BaseBehaviorTree(t, i.sEs, i.hps, n.DungeonId, n.QuestMarkId, n.OnlineType; n.GetUiPriority(), n.IsNewQuest, s); n.SetUpBehaviorTree(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "创建任务行为树时：任务不存在", ["任务Id", i.sEs]);
                break;
            case Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay:
            {
                var s = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(i.sEs);
                if (!s)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "创建玩法行为树时：玩法不存在", ["玩法Id", i.sEs]);
                    break
                }
                let e = void 0;
                0 !== s.CustomIconId && (e = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(s.CustomIconId)?.MarkId), (r = new BaseBehaviorTree_1.BaseBehaviorTree(t, i.sEs, i.hps, ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), e ?? GeneralLogicTreeDefine_1.COMMONLEVELPLAY_TRACKICONID, s.OnlineType; s.GetUiPriority())).SetUseInnerTrackIconId(void 0 !== e);
                s.SetUpBehaviorTree(r);
                break
            }
            case Protocol_1.Aki.Protocol.hps.Proto_BtTypeInst:
            {
                n = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
                if (!n)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "创建副本行为树时：副本不存在", ["副本Id", i.sEs]);
                    break
                }
                let e = GeneralLogicTreeDefine_1.COMMONLEVELPLAY_TRACKICONID;
                switch (n.SubType)
                {
                    case 2:
                        e = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMarkId(1);
                        break;
                    case 1:
                        e = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMarkId(3)
                }
                GeneralLogicTreeDefine_1.tempInstanceTreeIdSetNeedCustomMark.has(i.sEs) && (e = GeneralLogicTreeDefine_1.TEMP_INSTANCE_TREE_CUSTOM_MARK_ID);
                s = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(i.sEs)?.CustomTrackUiIcon;
                s = void 0 !== s && 0 < s ? ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(s)?.MarkId : void 0;
                e = s ?? e;
                o = !ModelManager_1.ModelManager.GameModeModel.WorldDone, (r = new BaseBehaviorTree_1.BaseBehaviorTree(t, i.sEs, i.hps, ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), e, n.OnlineType; n.GetUiPriority())).SetUseInnerTrackIconId(void 0 !== s);
                n.SetUpBehaviorTree(r);
                break
            }
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "创建行为树时找不到对应的行为树类型", ["行为树类型Id", i.hps])
        }
        if (r)
        {
            this.CYt.set(t, r);
            this.fYt.set(t, i.d9n);
            let e = this.gYt.get(i.hps);
            return e || (e = new Map; this.gYt.set(i.hps, e)), e.set(t, r), r.InitTree(i, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCreateBehaviorTree, t), r
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "创建行为树失败", ["行为树类型Id", i.hps], ["行为树Id", i.sEs])
    }
    RemoveBehaviorTree(e; i = 0)
    {
        var t = this.CYt.get(e);
        if (t) return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, e, i), t.Destroy();
        this.CYt.delete(e);
        this.gYt.get(t.BtType)?.delete(e), (i = this.Vhg?.get(t.BtType))?.get(t.TreeConfigId) === t && i.delete(t.TreeConfigId), t
    }
    AddToPendingDestroy(e, i)
    {
        this.c$1 && this.c$1.set(e, i)
    }
    TryToRemovePendingDestroy(e)
    {
        this.c$1 && void 0 === this.CYt?.get(e) && this.c$1.delete(e)
    }
    GetBehaviorTree(e; i = !1)
    {
        var t = this.CYt.get(e);
        return t || !i ? t : this.c$1.get(e)
    }
    GetBehaviorTreeOwnerId(e)
    {
        if (void 0 !== e) return this.fYt.get(e)
    }
    GetAllBehaviorTrees()
    {
        return this.CYt
    }
    GetBehaviorTreeByConfigId(e, i)
    {
        let t = this.Vhg?.get(e);
        if (t || (t = new Map; this.Vhg?.set(e, t)), !t.has(i))
            for (var [, r] of this.CYt ?? [])
                if (r.TreeConfigId === i && r.BtType === e)
                {
                    t.set(i, r);
                    break
                } return t.get(i)
    }
    SaveUpdateInfo(e, i)
    {
        var t, r, o;
        e = this.GetBehaviorTree(e);
        e && (o = (e = e.GetBlackBoard()).CreateShowData(); t = e.ContainTag(8); r = "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode(); o = new MissionViewDefine_1.QuestUpdateTipsShowData(o, r, t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestUpdateInfoAdd, o), e.RemoveTag(8))
    }
    SaveUpdateInfoByQuestId(e)
    {
        var i;
        e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        e && (i = "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode(); e = MissionViewDefine_1.LackResourceQuestViewShowData.Create(e.Id, e.QuestMarkId, e.NameKey, new MissionViewDefine_1.LackResourceQuestTextInfo("quest_lackResource_text"), void 0); e = new MissionViewDefine_1.QuestUpdateTipsShowData(e, i, !0, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestUpdateInfoAdd, e))
    }
    ApplyExpressionOccupation(e)
    {
        e && this.ExpressionOccupationTreeIncId !== e && (this.ExpressionOccupationTreeIncId = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeApplyExpressionOccupation, e))
    }
    IsExpressionInOccupying()
    {
        return void 0 !== this.ExpressionOccupationTreeIncId
    }
    IsExpressionOccupyingByTree(e)
    {
        return void 0 !== this.ExpressionOccupationTreeIncId && this.ExpressionOccupationTreeIncId === e
    }
    TryReleaseExpressionOccupation(e)
    {
        this.ExpressionOccupationTreeIncId && this.ExpressionOccupationTreeIncId === e && (this.ExpressionOccupationTreeIncId = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeReleaseExpressionOccupation, e))
    }
    UpdateGuideLineStartShowTime()
    {
        this.nno = TimeUtil_1.TimeUtil.GetServerTime()
    }
    GetGuideLineStartShowTime()
    {
        return this.nno
    }
    AddOccupationInfo(e)
    {
        this.pKs.set(e.qEs, MathUtils_1.MathUtils.LongToBigInt(e.w5n))
    }
    RemoveOccupationInfo(e)
    {
        this.pKs.delete(e)
    }
    IsOccupationExist(e)
    {
        return void 0 !== this.pKs.get(e)
    }
    IsInClosedSegmentOccupation()
    {
        for (var [e] of this.pKs)
            if ("ClosedSegment" === ConfigManager_1.ConfigManager.QuestNewConfig.GetOccupationType(e)) return !0;
        return !1
    }
    GetOccupationTreeId(e)
    {
        return this.pKs.get(e)
    }
    GetOccupationQuestName(e)
    {
        var e = this.pKs.get(e);
        return (e = e && this.GetBehaviorTree(e)) && e.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest ? ModelManager_1.ModelManager.QuestNewModel.GetQuest(e.TreeConfigId)?.Name ?? "" : ""
    }
    GetBehaviorTreeName(e)
    {
        var e = this.GetBehaviorTree(e);
        let i = "";
        return e && (e = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetLogicTreeContainer(e.BtType, e.TreeConfigId); i = e.Name), i
    }
    AddGuaranteeActionsWhenLogicTreeRemove(e, i, t)
    {
        6 === t?.Type && (t = t.TreeIncId; this.GuaranteeActionsWhenLogicTreeRemove.has(t) || this.GuaranteeActionsWhenLogicTreeRemove.set(t, []), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 94, "当前节点已经结束或者进入新的存档点，存档点前的黑幕保底行为进行额外记录", ["保底行为", e]); this.GuaranteeActionsWhenLogicTreeRemove.get(t).push(
        {
            Name: e,
            Params: i
        }))
    }
    PopGuaranteeActionsWhenLogicTreeRemove(i, t)
    {
        if (this.GuaranteeActionsWhenLogicTreeRemove.has(i))
        {
            var r = this.GuaranteeActionsWhenLogicTreeRemove.get(i);
            for (let e = r.length - 1; 0 <= e; e--)
            {
                var o = r[e];
                if (o.Name === t.Name) return r.splice(e, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 94, "移除额外记录的保底行为", ["保底行为", o]), 0 < r.length ? this.GuaranteeActionsWhenLogicTreeRemove.set(i, r) : this.GuaranteeActionsWhenLogicTreeRemove.delete(i), o
            }
        }
    }
    AddLevelPlayTrackBinding(e, i, t)
    {
        i = this.GetBehaviorTree(i);
        i && (i.BindingExpressionHolder?.AddWatchingLevelPlay(t), i.BindingExpressionHolder?.AddBindingExpression(e, t))
    }
    RemoveLevelPlayTrackBinding(e, i)
    {
        e = this.GetBehaviorTree(e);
        e && (e.BindingExpressionHolder?.RemoveBindingExpression(i), e.BindingExpressionHolder?.RemoveWatchingLevelPlay(i))
    }
}
exports.GeneralLogicTreeModel = GeneralLogicTreeModel;
//# sourceMappingURL=GeneralLogicTreeModel.js.map
