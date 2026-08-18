"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseController = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
InstOnlineType_1 = require("../../../Core/Define/Config/SubType/InstOnlineType");
InstanceDungeonById_1 = require("../../../Core/Define/ConfigQuery/InstanceDungeonById");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
PhantomItemByItemId_1 = require("../../../Core/Define/ConfigQuery/PhantomItemByItemId");
TowerDefenceInstanceById_1 = require("../../../Core/Define/ConfigQuery/TowerDefenceInstanceById");
TowerDefenceInstanceByInstanceId_1 = require("../../../Core/Define/ConfigQuery/TowerDefenceInstanceByInstanceId");
TowerDefenceMapMarkByActivityId_1 = require("../../../Core/Define/ConfigQuery/TowerDefenceMapMarkByActivityId");
TowerDefencePhantomById_1 = require("../../../Core/Define/ConfigQuery/TowerDefencePhantomById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
SolarSpeedDefine_1 = require("../Activity/ActivityContent/SolarisSpeed/SolarSpeedDefine");
TowerDefenseRolePanel_1 = require("../Activity/ActivityContent/SolarisSpeed/View/TowerDefenseRolePanel");
ActivityControllerBase_1 = require("../Activity/ActivityControllerBase");
EditFormationDefine_1 = require("../EditFormation/EditFormationDefine");
SplashScreenTask_1 = require("../SplashScreen/SplashScreenTask");
WorldMapController_1 = require("../WorldMap/WorldMapController");
TowerDefenceDefine_1 = require("./TowerDefenceDefine");
TowerDefenceInBattleView_1 = require("./View/TowerDefenceInBattleView");
TowerDefencePhantomIconItem_1 = require("./View/TowerDefencePhantomIconItem");
TowerDefencePhantomSkillItem_1 = require("./View/TowerDefencePhantomSkillItem");
TowerDefenceSubView_1 = require("./View/TowerDefenceSubView");
TowerDefenseTopHudHook_1 = require("./View/TowerDefenseTopHudHook");
class TowerDefenseController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.tZs = e =>
        {
            var r;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防活动状态变化时刷新的数据", ["notify", e]), e.Izs && ((r = ModelManager_1.ModelManager.TowerDefenseModel).PhantomMessageCache.ParseTowerDefenseActivityData(e.Izs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, r.PhantomMessageCache.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnActivityInfoUpdateNotify))
        };
        this.iZs = e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "副本数据发生变化时的变化，包括是否副本解锁，副本分数等", ["notify", e]), ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.ParseTowerDefenseInstanceDataList(e.Mzs, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnInstanceInfoUpdateNotify)
        };
        this.rZs = e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "战斗声骸升级/获得经验时刷新的数据", ["notify", e]), ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.ParseTowerDefenseOwnPhantomDataList(e.Dps), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnPhantomInfoUpdateNotify), TowerDefenseController.zra()
        };
        this.ECa = e =>
        {
            ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed ? TowerDefenseController.ERa(e) : ModelManager_1.ModelManager.TowerDefenseModel.DelayedEndNotify = e
        };
        this.Zra = e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "进入战斗副本时刷新的数据", ["notify", e]);
            var r, n;
            t = ModelManager_1.ModelManager.TowerDefenseModel;
            t.ResetPhantomOwnerDataList();
            for ([r, n] of e.Y7n.entries())
            {
                var o = t.PhantomOwnerDataList[r];
                a = n.hxs;
                l = a.s5n;
                o.RoleCfgId = n.Q6n;
                o.PhantomId = l, t.PhantomMessageCache.OwnPhantomInBattleDataCache.set(l, a)
            }
            ModelManager_1.ModelManager.BattleUiModel.RegisterTopPanelHook(new TowerDefenseTopHudHook_1.TowerDefenseTopHudHook)
        };
        this.tQa = r =>
        {
            const n = MathUtils_1.MathUtils.LongToNumber(r.ZM_);
            var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
            const t = TimeUtil_1.TimeUtil.SetTimeSecond(n - e);
            var o = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t + .5);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "局内角色角色角色复活通知", ["notify", r], ["time", n], ["local time with stop", e], ["local time", TimeUtil_1.TimeUtil.GetServerTimeStamp()], ["count down", o]), void 0 !== o.CountDownText && (TowerDefenseController.CheckIsSelf(r.W5n) ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefenceRoleDie", o.CountDownText) : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefencePlayerDie", o.CountDownText));
            const a = ModelManager_1.ModelManager.TowerDefenseModel;
            e = TimerSystem_1.GameplayTimerSystem.Forever(() =>
            {
                var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
                e >= n ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, r.W5n, r.Q6n), a.TryRemoveTimerInBattle(r.W5n, r.Q6n)) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, r.W5n, r.Q6n, TimeUtil_1.TimeUtil.SetTimeSecond(n - e), t)
            }, 100);
            a.TryAddTimerInBattle(e, r.W5n, r.Q6n)
        };
        this.iQa = r =>
        {
            const n = MathUtils_1.MathUtils.LongToNumber(r.ZM_);
            var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
            const t = TimeUtil_1.TimeUtil.SetTimeSecond(n - e);
            e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(.5 + TimeUtil_1.TimeUtil.SetTimeSecond(n - e));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "局内玩家玩家玩家复活通知", ["notify", r], ["time", MathUtils_1.MathUtils.LongToNumber(r.ZM_)], ["local time with stop", TimeUtil_1.TimeUtil.GetServerStopTimeStamp()], ["local time", TimeUtil_1.TimeUtil.GetServerTimeStamp()], ["count down", e]), TowerDefenseController.CheckIsSelf(r.W5n) ? ModelManager_1.ModelManager.TowerDefenseModel.SelfReviveTargetTimestampForUi = MathUtils_1.MathUtils.LongToNumber(r.ZM_) : void 0 !== e.CountDownText && (l = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(r.W5n)?.PlayerNumber ?? 0, ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefencePlayerRoleDie", l, e.CountDownText));
            const o = ModelManager_1.ModelManager.TowerDefenseModel;
            o.TryRemoveTimerInBattle(r.W5n);
            var a;
            l = ModelManager_1.ModelManager.BattleUiModel.FormationPanelData?.PositionItemMap;
            if (l)
            {
                const o = ModelManager_1.ModelManager.TowerDefenseModel;
                for (const [, i] of l) i.PlayerId === r.W5n && (a = TimerSystem_1.GameplayTimerSystem.Forever(() =>
                {
                    var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
                    e >= n ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, r.W5n, 0), o.TryRemoveTimerInBattle(r.W5n, i.RoleId)) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, r.W5n, 0, TimeUtil_1.TimeUtil.SetTimeSecond(n - e), t)
                }, 100), o.TryAddTimerInBattle(a, r.W5n, i.RoleId))
            }
        }
    }
    OnCreateActivityData(e)
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg()
    }
    OnCreateSubPageComponent(e)
    {
        return new TowerDefenceSubView_1.TowerDefenseSubView
    }
    OnGetActivityResource(e)
    {
        return "UiItem_LordGymMainA"
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return UiManager_1.UiManager.IsViewOpen("TowerDefenseLevelView")
    }
    OnOpenView(e)
    {
        var r;
        e.GetPreGuideQuestFinishState() ? 0 !== (r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigByActivityId(e.Id)).EntranceId ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(r.EntranceId) : (r = {
            MarkId: TowerDefenseController.GetMarkIdByActivityId(e.Id),
            MarkType: 0,
            OpenFogId: 0
        }, WorldMapController_1.WorldMapController.OpenView(2, !1, r)) : (r = e.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", r))
    }
    async OnOpenSubView(e; r = 0)
    {
        return "TowerDefenseLevelView" === e && (!!UiManager_1.UiManager.IsViewOpen("TowerDefenseLevelView") || !ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().CheckIfClose() && !(!(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigByActivityId(ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.Id)) || 0 === e.EntranceId) && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(e.EntranceId))
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshEditBattleRoleSlotData, TowerDefenseController.sZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseBeforeConfirmQuickRoleSelect, TowerDefenseController.aZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, TowerDefenseController.hZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnterInstanceDungeon, TowerDefenseController.lZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceDungeon, TowerDefenseController._Zs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceExternalConfirm, TowerDefenseController.Fil), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleScoreChanged, TowerDefenseController.mZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeDestroyInstanceDungeonEntranceView, TowerDefenseController.WZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseSelfPhantomConfirm, TowerDefenseController.yCa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, TowerDefenseController.yRa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, TowerDefenseController.IRa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectInstanceIdChallenge, TowerDefenseController.y1l)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshEditBattleRoleSlotData, TowerDefenseController.sZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseBeforeConfirmQuickRoleSelect, TowerDefenseController.aZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, TowerDefenseController.hZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnterInstanceDungeon, TowerDefenseController.lZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceDungeon, TowerDefenseController._Zs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceExternalConfirm, TowerDefenseController.Fil), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleScoreChanged, TowerDefenseController.mZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeDestroyInstanceDungeonEntranceView, TowerDefenseController.WZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseSelfPhantomConfirm, TowerDefenseController.yCa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, TowerDefenseController.yRa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, TowerDefenseController.IRa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSelectInstanceIdChallenge, TowerDefenseController.y1l)
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(25955; this.tZs), Net_1.Net.Register(27445; this.iZs), Net_1.Net.Register(23818; this.rZs), Net_1.Net.Register(16218; this.ECa), Net_1.Net.Register(24532; this.Zra), Net_1.Net.Register(17452; this.tQa), Net_1.Net.Register(22496; this.iQa)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(25955), Net_1.Net.UnRegister(27445), Net_1.Net.UnRegister(23818), Net_1.Net.UnRegister(16218), Net_1.Net.UnRegister(24532), Net_1.Net.UnRegister(17452), Net_1.Net.UnRegister(22496)
    }
    GetActivityLevelUnlockState(e)
    {
        return TowerDefenseController.CheckIsInstanceUnlock(e)
    }
    static MarkPhantomIconScrollDataChosen(e, r, n)
    {
        var t = ModelManager_1.ModelManager.TowerDefenseModel;
        o = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        o = t.GetOwnerData(o, n);
        if (r)
            if (o && o.PhantomId !== TowerDefenceDefine_1.DEFAULT_ID) t.CurrentSelfPhantomIdInUiTemp = o.PhantomId;
            else
                for (const i of e)
                {
                    var a = i.Data;
                    if (!a.IsOccupied && !a.IsLocked)
                    {
                        t.CurrentSelfPhantomIdInUiTemp = a.ConfigId;
                        break
                    }
                }
        for (const s of e)
        {
            var l = s.Data;
            l.IsChosen = t.CurrentSelfPhantomIdInUiTemp === l.ConfigId
        }
    }
    static CheckSelfPhantomCancelAble(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        n = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        n = r.GetOwnerData(n, e);
        return !(!n || n.PhantomId === TowerDefenceDefine_1.DEFAULT_ID) && r.CurrentSelfPhantomIdInUiTemp === n.PhantomId
    }
    static GetCurrentPhantomItemIdInBattle()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.GetCurrentPhantomIdInBattle();
        return TowerDefencePhantomById_1.configTowerDefencePhantomById.GetConfig(e)?.PhantomItemId ?? 0
    }
    static GetCurrentPhantomQualitySpritePathInBattle()
    {
        var e = TowerDefenseController.GetCurrentPhantomItemIdInBattle();
        e = PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(e)?.QualityId ?? 0;
        e = TowerDefenceDefine_1.inBattleQualitySpriteKey[e];
        return e ? ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e) ?? "" : ""
    }
    static BuildCurrentPhantomNameTextIdInBattle()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetCurrentPhantomNameTextId()
    }
    static GetNextLevelUnlockDescriptionInBattle()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        return e.GetCurrentPhantomSkillCfgListInBattle()[e.GetCurrentPhantomLevelInBattle()]?.UnlockDescription
    }
    static BuildPreviewRewardData()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetPreviewRewardData()
    }
    static BuildPhantomForInstanceDungeonEntranceData(e)
    {
        var r = [];
        for (const t of TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e).OptionalBuff)
        {
            var n = {
                ItemId: TowerDefencePhantomById_1.configTowerDefencePhantomById.GetConfig(t).PhantomItemId,
                IncId: 0
            };
            r.push([n, 0])
        }
        return r
    }
    static BuildRecommendLevelForInstanceDungeonEntranceData(e)
    {
        return {
            TextId: "RecommendLevel",
            Level: InstanceDungeonById_1.configInstanceDungeonById.GetConfig(e)?.RecommendLevel.get(1) ?? 0
        }
    }
    static BuildTotalScoreContent()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.TotalScore.toString()
    }
    static GetTotalScoreProgress()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        r = e.GetMaxScoreRewardThreshold();
        return r <= 0 ? 0 : (e = e.PhantomMessageCache.TotalScore / r, Math.min(1, Math.max(0, e)))
    }
    static BuildPhantomTipsInBattleData()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        r = e.GetCurrentPhantomSkillCfgListInBattle();
        n = e.GetCurrentPhantomLevelInBattle();
        r = r[n - 1];
        return {
            TitleTextId: r.Name,
            PhantomTextId: r.Name,
            Level: n,
            DescTextId: r.Description,
            DescArgs: e.GetCurrentPhantomSkillDescriptionArgsInBattle()
        }
    }
    static BuildTeamPhantomIconData(e, r)
    {
        e = ModelManager_1.ModelManager.TowerDefenseModel.GetOwnerData(e, r);
        if (e)
        {
            r = e.PhantomId;
            if (r && !(r <= 0))
            {
                e = TowerDefencePhantomById_1.configTowerDefencePhantomById.GetConfig(r);
                if (e) return PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(e.PhantomItemId)?.IconMiddle
            }
        }
    }
    static nZs(e)
    {
        return [
        {
            ButtonTextId: "Text_ButtonTextExit_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !1,
            OnClickedCallback: TowerDefenseController.CZs
        },
        {
            ButtonTextId: "TowerDefence_Restart",
            DescriptionTextId: "TowerDefence_GPint",
            DescriptionArgs: [e],
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !1,
            OnClickedCallback: TowerDefenseController.gZs
        }]
    }
    static BuildPhantomIdListByOwnRoleCfgIdList(e)
    {
        var r = [];
        if (TowerDefenseController.CheckInUiFlow())
        {
            var n = ModelManager_1.ModelManager.TowerDefenseModel;
            t = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            for (const a of e)
            {
                var o = n.GetOwnerData(t, a);
                let e = TowerDefenceDefine_1.DEFAULT_ID;
                o && (e = o.PhantomId), r.push(e)
            }
        }
        return r
    }
    static BuildInstanceCountDownTextParam(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        r = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        if (r)
        {
            n = n.PhantomMessageCache.StageMapCache.get(r.Id);
            if (n)
            {
                n = n.UnlockTime * TimeUtil_1.TimeUtil.Millisecond - TimeUtil_1.TimeUtil.GetServerTime();
                if (n <= 0) return "";
                var t = Math.max(n, TimeUtil_1.TimeUtil.Minute);
                let e = 1;
                r = 1;
                return t > CommonDefine_1.SECOND_PER_DAY ? (e = 3; r = 3) : n > CommonDefine_1.SECOND_PER_HOUR && (e = 2; r = 2), TimeUtil_1.TimeUtil.GetCountDownDataFormat2(t, e, r).CountDownText ?? ""
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "指定塔防副本协议数据不存在", ["InstanceId", e], ["TowerDefenseInstanceId", r.Id])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "副本ID与塔防副本表不对应", ["InstanceId", e])
    }
    static BuildInstanceCountDownText(e)
    {
        e = this.BuildInstanceCountDownTextParam(e);
        if (e) return StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityMowing_UnlockCondition"), e)
    }
    static dZs()
    {
        if (TowerDefenseController.CheckInUiFlow() && TowerDefenseController.toa())
        {
            var n = ModelManager_1.ModelManager.TowerDefenseModel;
            e = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
            if (e)
            {
                let r = 0;
                for (const s of e.TRs)
                {
                    var t = s.W5n;
                    for (const _ of s.J6n)
                    {
                        var o = _.Q6n;
                        a = _.Tzs;
                        l = TowerDefenseController.CheckIsSelf(t);
                        i = n.PhantomOwnerDataList[r++];
                        i.PlayerId = t;
                        i.IsSelf = l;
                        i.RoleCfgId = o;
                        i.RoleSkinId = _.eI_;
                        i.PhantomId = a, l && n.RoleCfgId2PhantomIdMapCache.set(o, a)
                    }
                }
                for (let e = r; e < EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) n.ResetPhantomOwnerDataByIndex(e), Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "同步匹配数据时，队伍不足3人，所以将不足的数据重置", ["第几个角色是空缺", e])
            }
        }
    }
    static Fea()
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        n = ModelManager_1.ModelManager.EditBattleTeamModel;
        for (let e = 0; e < EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
        {
            var t = n.GetRoleSlotData(e + 1);
            if (t)
            {
                var t = t.GetRoleData;
                o = r.PhantomOwnerDataList[e];
                if (t)
                {
                    o.PlayerId = t.PlayerId;
                    o.IsSelf = t.IsSelf;
                    o.RoleCfgId = t.ConfigId;
                    o.RoleSkinId = t.SkinId;
                    o.PhantomId = r.RoleCfgId2PhantomIdMapCache.get(t.ConfigId) ?? TowerDefenceDefine_1.DEFAULT_ID;
                    continue
                }
            }
            r.ResetPhantomOwnerDataByIndex(e)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "单机战队编辑界面同步后的Owner数据", ["OwnerData", r.PhantomOwnerDataList])
    }
    static zra()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        r = e.GetCurrentPhantomIdInBattle();
        e = e.PhantomMessageCache.OwnPhantomInBattleNewLevelUpFlagCache.get(r) ?? !1;
        !UiManager_1.UiManager.IsViewOpen("TowerDefenceInBattleTips") && e && UiManager_1.UiManager.OpenView("TowerDefenceInBattleTips")
    }
    static async EnterTowerDefense()
    {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
        r = ModelManager_1.ModelManager.EditBattleTeamModel;
        n = e.InstanceId;
        return n ? (r = r.GetOwnRoleConfigIdList[0], Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefense", 10, "进入塔防副本", ["instanceId", n], ["RoleIdList", r]), await ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(n, r, e.EntranceId, 0, void 0, ModelManager_1.ModelManager.TowerDefenseModel.GetProtocolPhantomIdList(r))) : (Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "进入副本失败，副本Id不存在", ["instanceId", n]), !1)
    }
    static RequestScoreReward(n)
    {
        if (0 !== n.length)
        {
            var e = Protocol_1.Aki.Protocol.gzs.create();
            const t = ModelManager_1.ModelManager.TowerDefenseModel;
            e.BVn = n, Net_1.Net.CallAsync(17143, e).then(e =>
            {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防积分奖励的response", ["response", e], ["rewardIds", n]), e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                {
                    for (const r of n) t.PhantomMessageCache.UpdateByScoreRewardRequest(r);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; t.GetPreviewRewardData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.PhantomMessageCache.Id)
                }
            }, () =>
            {})
        }
    }
    static RequestInstanceReward(n)
    {
        if (0 !== n.length)
        {
            var e = Protocol_1.Aki.Protocol.mzs.create();
            const t = ModelManager_1.ModelManager.TowerDefenseModel;
            e.BVn = n, Net_1.Net.CallAsync(22201, e).then(e =>
            {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防关卡奖励的response", ["response", e], ["instanceIds", n]), e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                {
                    for (const r of n) t.PhantomMessageCache.UpdateByInstanceRewardRequest(r);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; t.GetPreviewRewardData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.PhantomMessageCache.Id)
                }
            }, () =>
            {})
        }
    }
    static async RequestSelfRankData(e)
    {
        var r = Protocol_1.Aki.Protocol.Nhc.create();
        e = (r.s5n = e, await Net_1.Net.CallAsync(16481, r));
        e && ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetSelfServerData(e.mnc)
    }
    static async RequestRankList(e)
    {
        var r = Protocol_1.Aki.Protocol.nnc.create();
        e = (r.s5n = e, await Net_1.Net.CallAsync(17793, r));
        e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrTowerDefenceRankCd ? (ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetSelfServerData(e.mnc), ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetIsOpenAnonymousName(!e.lnc)) : e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24645) : (ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetFriendServerData(e.dnc), ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetSelfServerData(e.mnc), ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetIsOpenAnonymousName(!e.lnc)))
    }
    static RequestRankShowName(e, r)
    {
        var n = Protocol_1.Aki.Protocol.anc.create();
        n.lnc = e, Net_1.Net.Call(29727, n; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24645) : r?.())
        })
    }
    static HandleSettleViewExit()
    {
        ModelManager_1.ModelManager.TowerDefenseModel.IsNeedShowMainView = !0;
        ModelManager_1.ModelManager.InstanceDungeonModel.LastEnterRoleList = void 0, UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView"), UiManager_1.UiManager.IsViewShow("TowerDefenseSettleView") && UiManager_1.UiManager.CloseView("TowerDefenseSettleView"), ModelManager_1.ModelManager.TowerDefenseModel.ResetAllCache()
    }
    static RequestChallengeQuit()
    {
        var e = Protocol_1.Aki.Protocol.D4v.create();
        Net_1.Net.CallAsync(16729, e).then(e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25202) : TowerDefenseController.HandleSettleViewExit())
        }, () =>
        {})
    }
    static HandleSettleViewRestart(e = 0)
    {
        ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().CheckIfClose() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefenceActivityEnd") : ModelManager_1.ModelManager.GameModeModel.IsMulti ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "奖励结算时，申请多人投票"), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.SettleViewButtonSuccessOnMultiCallBack(e)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "奖励结算时，申请单人重进副本"), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon().finally(() =>
        {
            UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView")
        }))
    }
    static hsy()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        e.IsNeedShowMainView && (e.IsNeedShowMainView = !1; e.GetOrCreateParsedTowerDefenseMsg().CheckIfClose() || (e = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EntranceId)
        }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)))
    }
    static SetCurrentTowerDefensePhantomIdInUiTemp(e)
    {
        ModelManager_1.ModelManager.TowerDefenseModel.CurrentSelfPhantomIdInUiTemp = e
    }
    static ResetCurrentTowerDefensePhantomIdInUiTemp()
    {
        ModelManager_1.ModelManager.TowerDefenseModel.ResetCurrentPhantomIdInUiTempToFirstAvailable()
    }
    static ToggleInBattleView()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiToggleTowerDefenseInfoView)
    }
    static ResetCurrentPhantomLevelUpFlag(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        n = r.GetCurrentPhantomIdInBattle();
        t = r.GetCurrentPhantomLevelInBattle();
        r.PhantomMessageCache.OwnPhantomInBattleNewLevelUpFlagCache.set(n, e < t)
    }
    static TryReopenInBattleTip()
    {
        TowerDefenseController.zra()
    }
    static TryOpenPhantomViewByPlayerIdAndRoleId(e, r)
    {
        TowerDefenseController.CheckIsSelf(e) && (ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarPlayerReadyState(e) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TowerDefence_PhantasmTips") : (e = {
            RoleCfgId: r
        }, UiManager_1.UiManager.OpenView("TowerDefensePhantomView", e)))
    }
    static SyncSelfTowerDefensePhantomId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        n = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        n = r.GetOwnerData(n, e);
        n ? (n.PhantomId = r.CurrentSelfPhantomIdInUiTemp, r.RoleCfgId2PhantomIdMapCache.set(e, r.CurrentSelfPhantomIdInUiTemp), TowerDefenseController.toa() ? (n = ModelManager_1.ModelManager.EditBattleTeamModel, ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.MatchChangeRoleRequest(n.GetOwnRoleConfigIdList[0]).then(e =>
        {
            e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefensePhantomChanged)
        }, () =>
        {})) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "单机同步自己的声骸数据，id：" + r.CurrentSelfPhantomIdInUiTemp), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefensePhantomChanged))) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "自己选择声骸后，找不到自己的OwnerData，声骸ID不进行同步", ["roleCfgId", e])
    }
    static ERa(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "战斗结束时刷新的数据，然后根据是否在副本中决定是否打开奖励面板", ["notify", e]), ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e.KRs && ModelManager_1.ModelManager.GameModeModel.IsMulti ? this.Usc(e) : this.OpenTowerDefenseSettleView(e), UiManager_1.UiManager.IsViewOpen("TowerDefenceInBattleTips") && UiManager_1.UiManager.CloseView("TowerDefenceInBattleTips"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnTowerDefenseBattleEndNotify))
    }
    static OpenTowerDefenseResultView(t)
    {
        var o = t.r6n;
        o = TowerDefenceInstanceById_1.configTowerDefenceInstanceById.GetConfig(o);
        if (void 0 !== o)
        {
            o = o.IsDifficult;
            let e = "";
            r = "";
            n = void 0;
            var a = TowerDefenseController.nZs(t.tBs);
            o = (o ? (r = t.KRs ? (e = "TowerDefenceWinTime", TimeUtil_1.TimeUtil.GetTimeString(t.Qxs)) : (e = "TowerDefencelose", ""), a[1].DescriptionTextId = "TowerDefenceBestTime", a[1].DescriptionArgs = [TimeUtil_1.TimeUtil.GetTimeString(t.JM_)]) : t.KRs ? (e = "MowingCurrentPoint"; r = ""; n = t.SMs) : (e = "TowerDefencelose"; r = ""),
            {
                ConfigId: t.KRs ? TowerDefenceDefine_1.INSTANCE_SUCCESS : TowerDefenceDefine_1.INSTANCE_FAIL,
                IsSuccess: t.KRs,
                ExploreRecordInfo:
                {
                    TitleTextId: e,
                    Record: r,
                    RecordRollingTo: n,
                    IsNewRecord: o ? 0 !== t.Qxs && t.JM_ >= t.Qxs : t.SMs >= t.tBs && 0 !== t.SMs
                },
                ButtonInfoList: a
            });
            ControllerHolder_1.ControllerHolder.ItemRewardController.OpenExploreRewardViewNew(o)
        }
    }
    static OpenTowerDefenseSettleView(e)
    {
        UiManager_1.UiManager.OpenView("TowerDefenseSettleView", e)
    }
    static Usc(e)
    {
        var r = [];
        n = [];
        for (const s of e._nc)
        {
            var t = s.W5n;
            let e = 0;
            var o = n.indexOf(t);
            o = (-1 !== o ? e = o : (e = n.length, n.push(t)), ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(t));
            a = o?.IsSelf ?? !1;
            l = [];
            for (const _ of s.cnc)
            {
                var i = {
                    Title: _.s5n,
                    Count: _.SMs
                };
                l.push(i)
            }
            t = {
                Rank: 0,
                PlayerId: t,
                IsAddButtonAvailable: !a && !ModelManager_1.ModelManager.FriendModel.IsMyFriend(t),
                IsSelf: a,
                BgPath: SolarSpeedDefine_1.rankBgPathMap[0],
                MedalColorHex: SolarSpeedDefine_1.medalColorHex[0],
                FxColorHex: SolarSpeedDefine_1.fxColorHex[0],
                PlayerIndexIconPath: (a ? SolarSpeedDefine_1.playerIndexSelfIconMap : SolarSpeedDefine_1.playerIndexIconMap)[e],
                NameText: o?.PlayerName ?? "",
                IconData:
                {
                    IconPath: void 0 === o ? "" : ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(o.HeadId, !1).GetRoleHeadIconCircle()
                },
                BestTitle: s.tbs,
                DescDataList: l
            };
            r.push(t)
        }
        const s = {
            TitleId: "TowerDefenceSettlement01",
            RoleDataList: r,
            PanelType: TowerDefenseRolePanel_1.TowerDefenseRolePanel,
            ConfirmClick: () =>
            {
                TowerDefenseController.OpenTowerDefenseSettleView(e)
            }
        };
        UiManager_1.UiManager.OpenView("SolarSpeedResultView", s)
    }
    static GetLevelInBattle()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetCurrentPhantomLevelInBattle()
    }
    static GetLevelContentInBattle()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        return e.CheckCurrentActivityShowDifferent() ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("TowerDefencewenhao") ?? "" : e.GetCurrentPhantomLevelInBattle().toString()
    }
    static GetExpDataInBattle()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        if (!e.CheckCurrentActivityShowDifferent()) return e.GetCurrentPhantomExpPairInBattle()
    }
    static GetProgressInBattle()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.GetCurrentPhantomExpPairInBattle();
        return 0 === e.Exp ? 0 : 0 === e.Threshold ? 1 : e.Exp / e.Threshold
    }
    static GetIsFirstOpen()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().GetIfFirstOpen()
    }
    static GetActivitySubViewTitle()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().GetTitle()
    }
    static GetActivityCfg()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().LocalConfig
    }
    static GetActivityPreviewReward()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().GetPreviewReward()
    }
    static TryGetReviveViewName()
    {
        if (!UiManager_1.UiManager.IsViewOpen("ExploreRewardView")) return "TowerDefenceReviveView"
    }
    static GetCurrentSceneTeamItem()
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem
    }
    static GetAllOwnSceneTeamItems()
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0)
    }
    static GetRecordByInstanceId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return e ? r.PhantomMessageCache.StageMapCache.get(e.Id)?.Record ?? 0 : 0
    }
    static GetPassTimeContentByInstanceId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        let n = 0;
        return e && (r = r.PhantomMessageCache.StageMapCache.get(e.Id); n = r && r.Passed ? r.PassTime : 0), TimeUtil_1.TimeUtil.GetTimeString(n)
    }
    static GetTotalScoreLimitByInstanceId(e)
    {
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return e ? e.UnlockScoreLimit : 0
    }
    static GetCurrentScoreLimit()
    {
        var e;
        r = ModelManager_1.ModelManager.TowerDefenseModel;
        let n = 0;
        for ([e] of r.PhantomMessageCache.StageMapCache)
        {
            var t = TowerDefenceInstanceById_1.configTowerDefenceInstanceById.GetConfig(e);
            void 0 !== t && r.PhantomMessageCache.IsStageUnlockedByTowerDefenseInstanceId(e) && (n = t.UnlockScoreLimit > n ? t.UnlockScoreLimit : n)
        }
        return n
    }
    static GetMarkIdByActivityId(e)
    {
        e = TowerDefenceMapMarkByActivityId_1.configTowerDefenceMapMarkByActivityId.GetConfig(e);
        return void 0 === e ? 0 : e.MarkId
    }
    static GetSuitableInstanceId()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.GetSuitableInstanceId()
    }
    static GetSuitableStageId()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.GetSuitableStageId()
    }
    static CheckStageUnlockById(e)
    {
        var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        return !!r && (r.BossRush ? TowerDefenseController.CheckAllPrerequisiteStagesPassed() : !!TowerDefenseController.IsStageTimeReachedById(e) && (1 === r.Difficulty || (e = TowerDefenseController.GetSameGroupNormalStageId(r.GroupId)) <= 0 || TowerDefenseController.CheckStagePassedById(e)))
    }
    static IsStageTimeReachedById(e)
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.IsStageUnlockedByTowerDefenseInstanceId(e)
    }
    static CheckStageSelectableById(e)
    {
        var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        return !!r && (r.BossRush ? TowerDefenseController.CheckStageUnlockById(e) : (r = TowerDefenseController.GetSameGroupNormalStageId(r.GroupId)) <= 0 ? TowerDefenseController.IsStageTimeReachedById(e) : TowerDefenseController.IsStageTimeReachedById(r))
    }
    static GetSameGroupNormalStageId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (r)
            for (const t of r)
            {
                var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
                if (n && !n.BossRush && n.GroupId === e && 1 === n.Difficulty) return t.Id
            }
        return 0
    }
    static CheckAllPrerequisiteStagesPassed()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return !1;
        for (const n of e)
        {
            var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(n.Id);
            if (r && !r.BossRush && 1 === r.Difficulty && !TowerDefenseController.CheckStagePassedById(n.Id)) return !1
        }
        return !0
    }
    static GetSameGroupHardStageId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (r)
            for (const t of r)
            {
                var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
                if (n && !n.BossRush && n.GroupId === e && 1 !== n.Difficulty) return t.Id
            }
        return 0
    }
    static GetLatestUnlockedGroupId()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return 0;
        let r = 0;
        for (const t of e)
        {
            var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
            n && !n.BossRush && 1 === n.Difficulty && TowerDefenseController.IsStageTimeReachedById(t.Id) && (r = n.GroupId)
        }
        return r
    }
    static GetLastBossRushStageId()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return 0;
        let r = 0;
        for (const t of e)
        {
            var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
            n && n.BossRush && (r = t.Id)
        }
        return r
    }
    static GetDefaultSelectStageId()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return 0;
        for (const t of e)
        {
            var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
            if (r && !r.BossRush && (TowerDefenseController.CheckStageUnlockById(t.Id) && !TowerDefenseController.CheckStagePassedById(t.Id))) return t.Id
        }
        var n;
        e = TowerDefenseController.GetLastBossRushStageId();
        return 0 < e && TowerDefenseController.CheckStageUnlockById(e) ? e : (e = TowerDefenseController.GetLatestUnlockedGroupId()) <= 0 ? 0 : 0 < (n = TowerDefenseController.GetSameGroupHardStageId(e)) ? n : TowerDefenseController.GetSameGroupNormalStageId(e)
    }
    static BuildStageLockedHintById(e)
    {
        var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        if (r) return r.BossRush ?
        {
            TextId: TowerDefenceDefine_1.LEVEL_TEXT_BOSS_RUSH_LOCKED
        } : TowerDefenseController.IsStageTimeReachedById(e) ?
        {
            TextId: TowerDefenceDefine_1.LEVEL_TEXT_PRE_NORMAL_UNPASSED
        } : (e = TowerDefenseController.BuildInstanceCountDownTextParam(r.InstanceId)) ?
        {
            TextId: TowerDefenceDefine_1.LEVEL_TEXT_COUNT_DOWN_WRAP,
            Args: [e]
        } : void 0
    }
    static CheckStagePassedById(e)
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageMapCache.get(e)?.Passed ?? !1
    }
    static GetRecordByStageId(e)
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageMapCache.get(e)?.Record ?? 0
    }
    static GetPhantomSkillDescriptionArgsByPhantomId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        if (r.CheckCurrentActivityShowDifferent()) return r = r.PhantomConfigCache.get(e);
        e = PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(r.PhantomItemId).SkillId, ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillDescExByPhantomSkillIdAndQuality(e, 5)
    }
    static CheckActivityUnlockByCondition()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.GetOrCreateParsedTowerDefenseMsg().IsUnLock()
    }
    static CheckInInstanceDungeon()
    {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); 21 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType)
    }
    static CheckInBossRushInstance()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e)?.BossRush ?? !1
    }
    static CheckIsInstanceUnlock(e)
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.IsStageUnLocked(e)
    }
    static CheckIsInstanceSingle()
    {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.OnlineType === InstOnlineType_1.InstOnlineType.Single)
    }
    static CheckHasReward()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.CheckHasReward()
    }
    static CheckHasNewStage()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.HasNotClickNewLevel()
    }
    static CheckIsSelf(e)
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === e
    }
    static CheckActivityUnlockByMulti()
    {
        return !(ModelManager_1.ModelManager.GameModeModel.IsMulti && ModelManager_1.ModelManager.PlayerInfoModel.GetId() !== ModelManager_1.ModelManager.OnlineModel.OwnerId)
    }
    static CheckInUiFlow()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.IsUiFlowOpen
    }
    static CheckIsSelfEntrance(e)
    {
        return TowerDefenceDefine_1.entranceSet.has(e)
    }
    static CheckIsPhantomViewOpened()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.IsPhantomViewOpened
    }
    static CheckAllPhantomsReady()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        for (const n of e.PhantomOwnerDataList)
            if (r === n.PlayerId && 0 < n.RoleCfgId && n.PhantomId <= 0) return !1;
        return !0
    }
    static CheckHasSurvivalPhantom()
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.CheckHasSurvivalPhantom()
    }
    static CheckSelectStageIsBossRush()
    {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
        e = TowerDefenseController.toa() ? e.GetMatchingId() : e.SelectInstanceId;
        return TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e)?.BossRush ?? !1
    }
    static CheckNeedSurvivalWarning()
    {
        return TowerDefenseController.CheckSelectStageIsBossRush() && !TowerDefenseController.CheckHasSurvivalPhantom()
    }
    static CheckIsTowerEntity(e)
    {
        var r;
        return !!TowerDefenseController.CheckInInstanceDungeon() && (r = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !!(r = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(r))) && r.BaseEntityId === e.TrackTarget
    }
    static toa()
    {
        return 0 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState()
    }
    static CheckIsChallengeInstanceByInstanceId(e)
    {
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return void 0 !== e && e.IsDifficult
    }
    static CheckInstancePassedByInstanceId(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return !!e && (r.PhantomMessageCache.StageMapCache.get(e.Id)?.Passed ?? !1)
    }
    static CheckCurrentPhantomIsOccupiedInUi()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        return e.CheckPhantomIsOccupied(e.CurrentSelfPhantomIdInUiTemp)
    }
    static SetIsUiFlowOpen(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        r.IsUiFlowOpen = e;
        r.IsPhantomViewOpened = !1
    }
    static SetPhantomViewOpened(e)
    {
        ModelManager_1.ModelManager.TowerDefenseModel.IsPhantomViewOpened = e
    }
}(exports.TowerDefenseController = TowerDefenseController).BuildPhantomIconItem = () => new TowerDefencePhantomIconItem_1.TowerDefensePhantomIconItem;
TowerDefenseController.BuildPhantomSkillItem = () => new TowerDefencePhantomSkillItem_1.TowerDefensePhantomSkillItem;
TowerDefenseController.BuildPhantomSkillInBattleItem = () => new TowerDefenceInBattleView_1.TowerDefenseInBattleInfoItem;
TowerDefenseController.BuildPhantomIconScrollData = () =>
{
    var r = [];
    n = ModelManager_1.ModelManager.TowerDefenseModel;
    e = n.SortedPhantomConfigCache;
    t = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
    let o = void 0;
    if (TowerDefenseController.toa())
    {
        o = new Map;
        for (const D of ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarFormationDataList()) o.set(D.GetPlayerId(); D.GetOnlineNumber())
    }
    for (const M of e)
        if (n.CheckPhantomAvailableInActivityByActivityId(M.ActivityId))
        {
            var a = PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(M.PhantomItemId);
            l = TowerDefenseController.toa() ? t.GetMatchingId() : t.SelectInstanceId;
            i = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(l);
            l = (i || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 65, "副本ID配置错误，无法在塔防副本配置中找到，请检查联机塔防表和副本表", ["选中的副本ID", l]), !i?.OptionalBuff.includes(M.Id) ?? !0);
            i = {
                ConfigId: M.Id,
                HexColorPath: ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(M.MarkResourceId) ?? "",
                IsLocked: l,
                IsChosen: !1,
                IsOccupied: n.CheckPhantomIsOccupied(M.Id)
            };
            let e = void 0;
            if (o)
            {
                var s;
                _ = new Map;
                for (const T of n.PhantomOwnerDataList) T.PhantomId !== TowerDefenceDefine_1.DEFAULT_ID && T.PhantomId === M.Id && void 0 !== (s = o.get(T.PlayerId)) && _.set(s, T.IsSelf || (_.get(s) ?? !1));
                if (0 < _.size)
                {
                    var f, c;
                    d = [];
                    for ([f, c] of _) d.push(
                    {
                        Seat: f,
                        IsSelf: c
                    });
                    d.sort((e, r) => e.Seat - r.Seat);
                    e = {
                        Players: d
                    }
                }
            }
            i = {
                Type: 3,
                Data: i,
                PhantomId: M.PhantomItemId,
                QualityId: a.QualityId,
                IsLockVisibleBlack: l || !n.IsPhantomViewOpened,
                MultiPlayer: e
            };
            r.push(i)
        } return r.sort(TowerDefenseController.Bua), r
};
TowerDefenseController.BuildPhantomSkillLayoutData = () =>
{
    var e, r;
    n = [];
    t = ModelManager_1.ModelManager.TowerDefenseModel;
    for ([e, r] of t.PhantomConfigCache.get(t.CurrentSelfPhantomIdInUiTemp).SkillDataList.entries()) n.push(
    {
        SkillTextId: r.Name,
        DescriptionTextId: r.Description,
        DescriptionArgs: ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillDescExByPhantomSkillIdAndQuality(r.PhantomSkill, 5),
        Level: (e + 1).toString()
    });
    return n
};
TowerDefenseController.BuildPhantomOtherData = () =>
{
    var e;
    r = ModelManager_1.ModelManager.TowerDefenseModel;
    n = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
    t = r.PhantomConfigCache.get(r.CurrentSelfPhantomIdInUiTemp);
    if (t) return n = TowerDefenseController.toa() ? n.GetMatchingId() : n.SelectInstanceId;
    e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(n);
    t = {
        NameTextId: t.PhantomNameTextId,
        TypeIconPath: t.TypeIconPath,
        TypeTextId: t.PhantomTypeTextId,
        IsLocked: !e?.OptionalBuff.includes(r.CurrentSelfPhantomIdInUiTemp) ?? !0
    }, Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防声骸选择界面杂项数据", ["ITowerDefensePhantomOtherData", t], ["instanceId", n]), t
};
TowerDefenseController.BuildPhantomIconInBattleData = () =>
{
    var e = ModelManager_1.ModelManager.TowerDefenseModel.GetCurrentPhantomIdInBattle();
    e = TowerDefencePhantomById_1.configTowerDefencePhantomById.GetConfig(e)?.PhantomItemId;
    return {
        Type: 3,
        Data: e,
        PhantomId: e
    }
};
TowerDefenseController.BuildPhantomSkillInBattleLayoutData = () =>
{
    var e, r;
    n = [];
    t = ModelManager_1.ModelManager.TowerDefenseModel;
    o = t.GetCurrentPhantomSkillCfgListInBattle();
    a = t.GetCurrentPhantomLevelInBattle();
    l = a - 1;
    i = TowerDefenseController.CheckInBossRushInstance();
    s = a >= o.length;
    for ([e, r] of o.entries())(i && !s || e === l) && n.push(
    {
        Skill: r.Name,
        Description: r.Description,
        DescriptionArgs: ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillDescExByPhantomSkillIdAndQuality(r.PhantomSkill, 5),
        IsUnlock: a > e,
        IsCurrent: e === l
    });
    return n
};
TowerDefenseController.Bua = (e, r) =>
{
    e = e.Data;
    r = r.Data;
    return e.IsLocked === r.IsLocked ? e.ConfigId - r.ConfigId : e.IsLocked ? 1 : -1
};
TowerDefenseController.HandleOnClickReward = () =>
{
    UiManager_1.UiManager.OpenView("TowerDefenseRewardView", ModelManager_1.ModelManager.TowerDefenseModel.GetPreviewRewardData(), (e, r) =>
    {
        var n = UiManager_1.UiManager.IsViewOpen("TowerDefenseLevelView") ? "TowerDefenseLevelView" : "CommonActivityView";
        UiManager_1.UiManager.IsViewOpen(n) && UiManager_1.UiManager.GetViewByName(n)?.AddChildViewById(r)
    })
};
TowerDefenseController.aZs = () =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "当塔防快速选人确定时"), TowerDefenseController.CheckInUiFlow() && (TowerDefenseController.Fea(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefensePhantomChanged))
};
TowerDefenseController.hZs = () =>
{};
TowerDefenseController.lZs = () =>
{
    TowerDefenseController.CheckInInstanceDungeon() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseShowInBattleView, !0)
};
TowerDefenseController._Zs = () =>
{
    ModelManager_1.ModelManager.TowerDefenseModel.ResetTimerCacheInBattle();
    var e = UiManager_1.UiManager.GetViewByName("BattleView");
    e && e.ResetFormationCooldownExternal(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseShowInBattleView, !1)
};
TowerDefenseController.Fil = () =>
{
    TowerDefenseController.CheckInInstanceDungeon() && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
    {
        UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView");
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        e.IsNeedShowMainView = !0, e.ResetAllCache()
    })
};
TowerDefenseController.CZs = e =>
{
    TowerDefenseController.RequestChallengeQuit()
};
TowerDefenseController.gZs = e =>
{
    TowerDefenseController.HandleSettleViewRestart(e)
};
TowerDefenseController.mZs = (e, r) =>
{
    TowerDefenseController.CheckInInstanceDungeon() && Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "战斗分数", ["scoreId", e], ["scoreValue", r])
};
TowerDefenseController.WZs = () =>
{
    TowerDefenseController.CheckInUiFlow() || Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "当前关闭的是副本入口面板，但是该面板不是因为由塔防活动拉起的");
    TowerDefenseController.SetIsUiFlowOpen(!1)
};
TowerDefenseController.sZs = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "当队伍选人变化时", ["Reason", e]), TowerDefenseController.CheckInUiFlow() && (TowerDefenseController.toa() ? TowerDefenseController.dZs() : ("单机切换队伍时" === e && ModelManager_1.ModelManager.TowerDefenseModel.RoleCfgId2PhantomIdMapCache.clear(), TowerDefenseController.Fea()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefensePhantomChanged))
};
TowerDefenseController.yCa = e =>
{
    TowerDefenseController.SyncSelfTowerDefensePhantomId(e), TowerDefenseController.ResetCurrentTowerDefensePhantomIdInUiTemp()
};
TowerDefenseController.yRa = () =>
{
    var e;
    TowerDefenseController.hsy(), TowerDefenseController.CheckInInstanceDungeon() && (e = ModelManager_1.ModelManager.TowerDefenseModel).DelayedEndNotify && (TowerDefenseController.ERa(e.DelayedEndNotify); e.DelayedEndNotify = void 0)
};
TowerDefenseController.IRa = e =>
{
    TowerDefenseController.CheckInUiFlow() && "EditBattleTeamView" === e && (UiManager_1.UiManager.IsViewOpen("TowerDefensePhantomView") && UiManager_1.UiManager.CloseView("TowerDefensePhantomView"), ModelManager_1.ModelManager.TowerDefenseModel.RoleCfgId2PhantomIdMapCache.clear(), TowerDefenseController.CheckActivityUnlockByMulti() || TowerDefenseController.SetIsUiFlowOpen(!1))
};
TowerDefenseController.y1l = e =>
{
    ModelManager_1.ModelManager.TowerDefenseModel.SetLevelHasClickByInstanceId(e)
};
//# sourceMappingURL=TowerDefenceController.js.map
