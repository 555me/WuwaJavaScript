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
            var n;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防活动状态变化时刷新的数据", ["notify", e]), e.Izs && ((n = ModelManager_1.ModelManager.TowerDefenseModel).PhantomMessageCache.ParseTowerDefenseActivityData(e.Izs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, n.PhantomMessageCache.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnActivityInfoUpdateNotify))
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
            var n, r;
            t = ModelManager_1.ModelManager.TowerDefenseModel;
            t.ResetPhantomOwnerDataList();
            for ([n, r] of e.Y7n.entries())
            {
                var o = t.PhantomOwnerDataList[n];
                a = r.hxs;
                l = a.s5n;
                o.RoleCfgId = r.Q6n;
                o.PhantomId = l, t.PhantomMessageCache.OwnPhantomInBattleDataCache.set(l, a)
            }
            ModelManager_1.ModelManager.BattleUiModel.RegisterTopPanelHook(new TowerDefenseTopHudHook_1.TowerDefenseTopHudHook)
        };
        this.tQa = n =>
        {
            const r = MathUtils_1.MathUtils.LongToNumber(n.ZM_);
            var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
            const t = TimeUtil_1.TimeUtil.SetTimeSecond(r - e);
            var o = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t + .5);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "局内角色角色角色复活通知", ["notify", n], ["time", r], ["local time with stop", e], ["local time", TimeUtil_1.TimeUtil.GetServerTimeStamp()], ["count down", o]), void 0 !== o.CountDownText && (TowerDefenseController.CheckIsSelf(n.W5n) ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefenceRoleDie", o.CountDownText) : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefencePlayerDie", o.CountDownText));
            const a = ModelManager_1.ModelManager.TowerDefenseModel;
            e = TimerSystem_1.GameplayTimerSystem.Forever(() =>
            {
                var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
                e >= r ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, n.W5n, n.Q6n), a.TryRemoveTimerInBattle(n.W5n, n.Q6n)) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, n.W5n, n.Q6n, TimeUtil_1.TimeUtil.SetTimeSecond(r - e), t)
            }, 100);
            a.TryAddTimerInBattle(e, n.W5n, n.Q6n)
        };
        this.iQa = n =>
        {
            const r = MathUtils_1.MathUtils.LongToNumber(n.ZM_);
            var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
            const t = TimeUtil_1.TimeUtil.SetTimeSecond(r - e);
            e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(.5 + TimeUtil_1.TimeUtil.SetTimeSecond(r - e));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "局内玩家玩家玩家复活通知", ["notify", n], ["time", MathUtils_1.MathUtils.LongToNumber(n.ZM_)], ["local time with stop", TimeUtil_1.TimeUtil.GetServerStopTimeStamp()], ["local time", TimeUtil_1.TimeUtil.GetServerTimeStamp()], ["count down", e]), TowerDefenseController.CheckIsSelf(n.W5n) ? ModelManager_1.ModelManager.TowerDefenseModel.SelfReviveTargetTimestampForUi = MathUtils_1.MathUtils.LongToNumber(n.ZM_) : void 0 !== e.CountDownText && (l = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(n.W5n)?.PlayerNumber ?? 0, ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TowerDefencePlayerRoleDie", l, e.CountDownText));
            const o = ModelManager_1.ModelManager.TowerDefenseModel;
            o.TryRemoveTimerInBattle(n.W5n);
            var a;
            l = ModelManager_1.ModelManager.BattleUiModel.FormationPanelData?.PositionItemMap;
            if (l)
            {
                const o = ModelManager_1.ModelManager.TowerDefenseModel;
                for (const [, i] of l) i.PlayerId === n.W5n && (a = TimerSystem_1.GameplayTimerSystem.Forever(() =>
                {
                    var e = TimeUtil_1.TimeUtil.GetServerStopTimeStamp();
                    e >= r ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, n.W5n, 0), o.TryRemoveTimerInBattle(n.W5n, i.RoleId)) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, n.W5n, 0, TimeUtil_1.TimeUtil.SetTimeSecond(r - e), t)
                }, 100), o.TryAddTimerInBattle(a, n.W5n, i.RoleId))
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
        return !1
    }
    OnOpenView(e)
    {}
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
    static MarkPhantomIconScrollDataChosen(e, n, r)
    {
        var t = ModelManager_1.ModelManager.TowerDefenseModel;
        o = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        o = t.GetOwnerData(o, r);
        if (n)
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
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        r = n.GetOwnerData(r, e);
        return !(!r || r.PhantomId === TowerDefenceDefine_1.DEFAULT_ID) && n.CurrentSelfPhantomIdInUiTemp === r.PhantomId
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
        var n = [];
        for (const t of TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e).OptionalBuff)
        {
            var r = {
                ItemId: TowerDefencePhantomById_1.configTowerDefencePhantomById.GetConfig(t).PhantomItemId,
                IncId: 0
            };
            n.push([r, 0])
        }
        return n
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
        n = e.GetMaxScoreRewardThreshold();
        return n <= 0 ? 0 : (e = e.PhantomMessageCache.TotalScore / n, Math.min(1, Math.max(0, e)))
    }
    static BuildPhantomTipsInBattleData()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        n = e.GetCurrentPhantomSkillCfgListInBattle();
        r = e.GetCurrentPhantomLevelInBattle();
        n = n[r - 1];
        return {
            TitleTextId: n.Name,
            PhantomTextId: n.Name,
            Level: r,
            DescTextId: n.Description,
            DescArgs: e.GetCurrentPhantomSkillDescriptionArgsInBattle()
        }
    }
    static BuildTeamPhantomIconData(e, n)
    {
        e = ModelManager_1.ModelManager.TowerDefenseModel.GetOwnerData(e, n);
        if (e)
        {
            n = e.PhantomId;
            if (n && !(n <= 0))
            {
                e = TowerDefencePhantomById_1.configTowerDefencePhantomById.GetConfig(n);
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
        var n = [];
        if (TowerDefenseController.CheckInUiFlow())
        {
            var r = ModelManager_1.ModelManager.TowerDefenseModel;
            t = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            for (const a of e)
            {
                var o = r.GetOwnerData(t, a);
                let e = TowerDefenceDefine_1.DEFAULT_ID;
                o && (e = o.PhantomId), n.push(e)
            }
        }
        return n
    }
    static BuildInstanceCountDownTextParam(e)
    {
        var r = ModelManager_1.ModelManager.TowerDefenseModel;
        n = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        if (n)
        {
            r = r.PhantomMessageCache.StageMapCache.get(n.Id);
            if (r)
            {
                r = r.UnlockTime * TimeUtil_1.TimeUtil.Millisecond - TimeUtil_1.TimeUtil.GetServerTime();
                if (r <= 0) return "";
                var t = Math.max(r, TimeUtil_1.TimeUtil.Minute);
                let e = 1;
                n = 1;
                return t > CommonDefine_1.SECOND_PER_DAY ? (e = 3; n = 3) : r > CommonDefine_1.SECOND_PER_HOUR && (e = 2; n = 2), TimeUtil_1.TimeUtil.GetCountDownDataFormat2(t, e, n).CountDownText ?? ""
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "指定塔防副本协议数据不存在", ["InstanceId", e], ["TowerDefenseInstanceId", n.Id])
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
            var r = ModelManager_1.ModelManager.TowerDefenseModel;
            e = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
            if (e)
            {
                let n = 0;
                for (const s of e.TRs)
                {
                    var t = s.W5n;
                    for (const _ of s.J6n)
                    {
                        var o = _.Q6n;
                        a = _.Tzs;
                        l = TowerDefenseController.CheckIsSelf(t);
                        i = r.PhantomOwnerDataList[n++];
                        i.PlayerId = t;
                        i.IsSelf = l;
                        i.RoleCfgId = o;
                        i.RoleSkinId = _.eI_;
                        i.PhantomId = a, l && r.RoleCfgId2PhantomIdMapCache.set(o, a)
                    }
                }
                for (let e = n; e < EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) r.ResetPhantomOwnerDataByIndex(e), Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "同步匹配数据时，队伍不足3人，所以将不足的数据重置", ["第几个角色是空缺", e])
            }
        }
    }
    static Fea()
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        r = ModelManager_1.ModelManager.EditBattleTeamModel;
        for (let e = 0; e < EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
        {
            var t = r.GetRoleSlotData(e + 1);
            if (t)
            {
                var t = t.GetRoleData;
                o = n.PhantomOwnerDataList[e];
                if (t)
                {
                    o.PlayerId = t.PlayerId;
                    o.IsSelf = t.IsSelf;
                    o.RoleCfgId = t.ConfigId;
                    o.RoleSkinId = t.SkinId;
                    o.PhantomId = n.RoleCfgId2PhantomIdMapCache.get(t.ConfigId) ?? TowerDefenceDefine_1.DEFAULT_ID;
                    continue
                }
            }
            n.ResetPhantomOwnerDataByIndex(e)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "单机战队编辑界面同步后的Owner数据", ["OwnerData", n.PhantomOwnerDataList])
    }
    static zra()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        n = e.GetCurrentPhantomIdInBattle();
        e = e.PhantomMessageCache.OwnPhantomInBattleNewLevelUpFlagCache.get(n) ?? !1;
        !UiManager_1.UiManager.IsViewOpen("TowerDefenceInBattleTips") && e && UiManager_1.UiManager.OpenView("TowerDefenceInBattleTips")
    }
    static async EnterTowerDefense()
    {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
        n = ModelManager_1.ModelManager.EditBattleTeamModel;
        r = e.InstanceId;
        return r ? (n = n.GetOwnRoleConfigIdList[0], Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefense", 10, "进入塔防副本", ["instanceId", r], ["RoleIdList", n]), await ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r, n, e.EntranceId, 0, void 0, ModelManager_1.ModelManager.TowerDefenseModel.GetProtocolPhantomIdList(n))) : (Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "进入副本失败，副本Id不存在", ["instanceId", r]), !1)
    }
    static RequestScoreReward(n)
    {
        var e = Protocol_1.Aki.Protocol.gzs.create();
        const r = ModelManager_1.ModelManager.TowerDefenseModel;
        e.BVn = [n], Net_1.Net.CallAsync(17143, e).then(e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防积分奖励的response", ["response", e], ["rewardId", n]), e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (r.PhantomMessageCache.UpdateByScoreRewardRequest(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; r.GetPreviewRewardData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, r.PhantomMessageCache.Id))
        }, () =>
        {})
    }
    static RequestInstanceReward(n)
    {
        var e = Protocol_1.Aki.Protocol.mzs.create();
        const r = ModelManager_1.ModelManager.TowerDefenseModel;
        e.BVn = [n], Net_1.Net.CallAsync(22201, e).then(e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防关卡奖励的response", ["response", e], ["instanceId", n]), e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (r.PhantomMessageCache.UpdateByInstanceRewardRequest(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; r.GetPreviewRewardData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, r.PhantomMessageCache.Id))
        }, () =>
        {})
    }
    static async RequestSelfRankData(e)
    {
        var n = Protocol_1.Aki.Protocol.Nhc.create();
        e = (n.s5n = e, await Net_1.Net.CallAsync(16481, n));
        e && ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetSelfServerData(e.mnc)
    }
    static async RequestRankList(e)
    {
        var n = Protocol_1.Aki.Protocol.nnc.create();
        e = (n.s5n = e, await Net_1.Net.CallAsync(17793, n));
        e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrTowerDefenceRankCd ? (ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetSelfServerData(e.mnc), ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetIsOpenAnonymousName(!e.lnc)) : e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24645) : (ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetFriendServerData(e.dnc), ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetSelfServerData(e.mnc), ModelManager_1.ModelManager.TowerDefenseModel.RankData.SetIsOpenAnonymousName(!e.lnc)))
    }
    static RequestRankShowName(e, n)
    {
        var r = Protocol_1.Aki.Protocol.anc.create();
        r.lnc = e, Net_1.Net.Call(29727, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24645) : n?.())
        })
    }
    static async HandleSettleViewExit()
    {
        try
        {
            return await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        }
        finally
        {
            UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView"), UiManager_1.UiManager.IsViewShow("TowerDefenseSettleView") && UiManager_1.UiManager.CloseView("TowerDefenseSettleView"), ModelManager_1.ModelManager.TowerDefenseModel.ResetAllCache()
        }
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
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        r = n.GetCurrentPhantomIdInBattle();
        t = n.GetCurrentPhantomLevelInBattle();
        n.PhantomMessageCache.OwnPhantomInBattleNewLevelUpFlagCache.set(r, e < t)
    }
    static TryReopenInBattleTip()
    {
        TowerDefenseController.zra()
    }
    static TryOpenPhantomViewByPlayerIdAndRoleId(e, n)
    {
        TowerDefenseController.CheckIsSelf(e) && (ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarPlayerReadyState(e) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TowerDefence_PhantasmTips") : (e = {
            RoleCfgId: n
        }, UiManager_1.UiManager.OpenView("TowerDefencePhantomView", e)))
    }
    static SyncSelfTowerDefensePhantomId(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        r = n.GetOwnerData(r, e);
        r ? (r.PhantomId = n.CurrentSelfPhantomIdInUiTemp, n.RoleCfgId2PhantomIdMapCache.set(e, n.CurrentSelfPhantomIdInUiTemp), TowerDefenseController.toa() ? (r = ModelManager_1.ModelManager.EditBattleTeamModel, ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.MatchChangeRoleRequest(r.GetOwnRoleConfigIdList[0]).then(e =>
        {
            e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefensePhantomChanged)
        }, () =>
        {})) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "单机同步自己的声骸数据，id：" + n.CurrentSelfPhantomIdInUiTemp), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefensePhantomChanged))) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 65, "自己选择声骸后，找不到自己的OwnerData，声骸ID不进行同步", ["roleCfgId", e])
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
            n = "";
            r = void 0;
            var a = TowerDefenseController.nZs(t.tBs);
            o = (o ? (n = t.KRs ? (e = "TowerDefenceWinTime", TimeUtil_1.TimeUtil.GetTimeString(t.Qxs)) : (e = "TowerDefencelose", ""), a[1].DescriptionTextId = "TowerDefenceBestTime", a[1].DescriptionArgs = [TimeUtil_1.TimeUtil.GetTimeString(t.JM_)]) : t.KRs ? (e = "MowingCurrentPoint"; n = ""; r = t.SMs) : (e = "TowerDefencelose"; n = ""),
            {
                ConfigId: t.KRs ? TowerDefenceDefine_1.INSTANCE_SUCCESS : TowerDefenceDefine_1.INSTANCE_FAIL,
                IsSuccess: t.KRs,
                ExploreRecordInfo:
                {
                    TitleTextId: e,
                    Record: n,
                    RecordRollingTo: r,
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
        var n = [];
        r = [];
        for (const s of e._nc)
        {
            var t = s.W5n;
            let e = 0;
            var o = r.indexOf(t);
            o = (-1 !== o ? e = o : (e = r.length, r.push(t)), ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(t));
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
            n.push(t)
        }
        const s = {
            TitleId: "TowerDefenceSettlement01",
            RoleDataList: n,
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
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return e ? n.PhantomMessageCache.StageMapCache.get(e.Id)?.Record ?? 0 : 0
    }
    static GetPassTimeContentByInstanceId(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        let r = 0;
        return e && (n = n.PhantomMessageCache.StageMapCache.get(e.Id); r = n && n.Passed ? n.PassTime : 0), TimeUtil_1.TimeUtil.GetTimeString(r)
    }
    static GetTotalScoreLimitByInstanceId(e)
    {
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return e ? e.UnlockScoreLimit : 0
    }
    static GetCurrentScoreLimit()
    {
        var e;
        n = ModelManager_1.ModelManager.TowerDefenseModel;
        let r = 0;
        for ([e] of n.PhantomMessageCache.StageMapCache)
        {
            var t = TowerDefenceInstanceById_1.configTowerDefenceInstanceById.GetConfig(e);
            void 0 !== t && n.PhantomMessageCache.IsStageUnlockedByTowerDefenseInstanceId(e) && (r = t.UnlockScoreLimit > r ? t.UnlockScoreLimit : r)
        }
        return r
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
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        return !!n && (n.BossRush ? TowerDefenseController.CheckAllPrerequisiteStagesPassed() : !!TowerDefenseController.IsStageTimeReachedById(e) && (1 === n.Difficulty || (e = TowerDefenseController.GetSameGroupNormalStageId(n.GroupId)) <= 0 || TowerDefenseController.CheckStagePassedById(e)))
    }
    static IsStageTimeReachedById(e)
    {
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.IsStageUnlockedByTowerDefenseInstanceId(e)
    }
    static CheckStageSelectableById(e)
    {
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        return !!n && (n.BossRush ? TowerDefenseController.CheckStageUnlockById(e) : (n = TowerDefenseController.GetSameGroupNormalStageId(n.GroupId)) <= 0 ? TowerDefenseController.IsStageTimeReachedById(e) : TowerDefenseController.IsStageTimeReachedById(n))
    }
    static GetSameGroupNormalStageId(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (n)
            for (const t of n)
            {
                var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
                if (r && !r.BossRush && r.GroupId === e && 1 === r.Difficulty) return t.Id
            }
        return 0
    }
    static CheckAllPrerequisiteStagesPassed()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return !1;
        for (const r of e)
        {
            var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(r.Id);
            if (n && !n.BossRush && 1 === n.Difficulty && !TowerDefenseController.CheckStagePassedById(r.Id)) return !1
        }
        return !0
    }
    static GetSameGroupHardStageId(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (n)
            for (const t of n)
            {
                var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
                if (r && !r.BossRush && r.GroupId === e && 1 !== r.Difficulty) return t.Id
            }
        return 0
    }
    static GetLatestUnlockedGroupId()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return 0;
        let n = 0;
        for (const t of e)
        {
            var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
            r && !r.BossRush && 1 === r.Difficulty && TowerDefenseController.IsStageTimeReachedById(t.Id) && (n = r.GroupId)
        }
        return n
    }
    static GetLastBossRushStageId()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return 0;
        let n = 0;
        for (const t of e)
        {
            var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t.Id);
            r && r.BossRush && (n = t.Id)
        }
        return n
    }
    static GetDefaultSelectStageId()
    {
        if (!ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache) return 0;
        if (TowerDefenseController.CheckAllPrerequisiteStagesPassed())
        {
            var e = TowerDefenseController.GetLastBossRushStageId();
            if (0 < e) return e
        }
        var n;
        e = TowerDefenseController.GetLatestUnlockedGroupId();
        return e <= 0 ? 0 : (n = TowerDefenseController.GetSameGroupNormalStageId(e); e = TowerDefenseController.GetSameGroupHardStageId(e), (!(0 < n && TowerDefenseController.CheckStagePassedById(n) && 0 < e) || TowerDefenseController.CheckStagePassedById(e)) && 0 < n ? n : e)
    }
    static BuildStageLockedHintById(e)
    {
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        if (n) return n.BossRush ?
        {
            TextId: TowerDefenceDefine_1.LEVEL_TEXT_BOSS_RUSH_LOCKED
        } : TowerDefenseController.IsStageTimeReachedById(e) ?
        {
            TextId: TowerDefenceDefine_1.LEVEL_TEXT_PRE_NORMAL_UNPASSED
        } : (e = TowerDefenseController.BuildInstanceCountDownTextParam(n.InstanceId)) ?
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
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        if (n.CheckCurrentActivityShowDifferent()) return n = n.PhantomConfigCache.get(e);
        e = PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(n.PhantomItemId).SkillId, ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillDescExByPhantomSkillIdAndQuality(e, 5)
    }
    static GetPhantomSkillDescriptionByPhantomId(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        if (n.CheckCurrentActivityShowDifferent()) return n = n.PhantomConfigCache.get(e);
        e = PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(n.PhantomItemId).SkillId, ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(e).DescriptionEx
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
        n = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        for (const r of e.PhantomOwnerDataList)
            if (n === r.PlayerId && 0 < r.RoleCfgId && r.PhantomId <= 0) return !1;
        return !0
    }
    static CheckIsTowerEntity(e)
    {
        var n;
        return !!TowerDefenseController.CheckInInstanceDungeon() && (n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !!(n = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(n))) && n.BaseEntityId === e.TrackTarget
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
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(e);
        return !!e && (n.PhantomMessageCache.StageMapCache.get(e.Id)?.Passed ?? !1)
    }
    static CheckCurrentPhantomIsOccupiedInUi()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel;
        return e.CheckPhantomIsOccupied(e.CurrentSelfPhantomIdInUiTemp)
    }
    static SetIsUiFlowOpen(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel;
        n.IsUiFlowOpen = e;
        n.IsPhantomViewOpened = !1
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
    var n = [];
    r = ModelManager_1.ModelManager.TowerDefenseModel;
    e = r.SortedPhantomConfigCache;
    t = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
    let o = void 0;
    if (ModelManager_1.ModelManager.GameModeModel.IsMulti)
    {
        o = new Map;
        for (const d of ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarFormationDataList()) o.set(d.GetPlayerId(); d.GetOnlineNumber())
    }
    for (const T of e)
        if (r.CheckPhantomAvailableInActivityByActivityId(T.ActivityId))
        {
            var a = PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(T.PhantomItemId);
            l = TowerDefenseController.toa() ? t.GetMatchingId() : t.SelectInstanceId;
            i = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(l);
            l = (i || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 65, "副本ID配置错误，无法在塔防副本配置中找到，请检查联机塔防表和副本表", ["选中的副本ID", l]), !i?.OptionalBuff.includes(T.Id) ?? !0);
            i = {
                ConfigId: T.Id,
                HexColorPath: ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(T.MarkResourceId) ?? "",
                IsLocked: l,
                IsChosen: !1,
                IsOccupied: r.CheckPhantomIsOccupied(T.Id)
            };
            let e = void 0;
            if (o)
            {
                var s;
                _ = new Map;
                for (const w of r.PhantomOwnerDataList) w.PhantomId !== TowerDefenceDefine_1.DEFAULT_ID && w.PhantomId === T.Id && void 0 !== (s = o.get(w.PlayerId)) && _.set(s, w.IsSelf || (_.get(s) ?? !1));
                if (0 < _.size)
                {
                    var f, c;
                    D = [];
                    for ([f, c] of _) D.push(
                    {
                        Seat: f,
                        IsSelf: c
                    });
                    D.sort((e, n) => e.Seat - n.Seat);
                    e = {
                        Players: D
                    }
                }
            }
            i = {
                Type: 3,
                Data: i,
                PhantomId: T.PhantomItemId,
                QualityId: a.QualityId,
                IsLockVisibleBlack: l || !r.IsPhantomViewOpened,
                MultiPlayer: e
            };
            n.push(i)
        } return n.sort(TowerDefenseController.Bua), n
};
TowerDefenseController.BuildPhantomSkillLayoutData = () =>
{
    var e, n;
    r = [];
    t = ModelManager_1.ModelManager.TowerDefenseModel;
    o = t.PhantomConfigCache.get(t.CurrentSelfPhantomIdInUiTemp);
    a = TowerDefenseController.GetPhantomSkillDescriptionArgsByPhantomId(t.CurrentSelfPhantomIdInUiTemp);
    for ([e, n] of o.SkillDataList.entries())
    {
        var l = TowerDefenseController.GetPhantomSkillDescriptionByPhantomId(t.CurrentSelfPhantomIdInUiTemp) ?? n.Description;
        r.push(
        {
            SkillTextId: n.Name,
            DescriptionTextId: l,
            DescriptionArgs: a,
            Level: (e + 1).toString()
        })
    }
    return r
};
TowerDefenseController.BuildPhantomOtherData = () =>
{
    var e;
    n = ModelManager_1.ModelManager.TowerDefenseModel;
    r = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
    t = n.PhantomConfigCache.get(n.CurrentSelfPhantomIdInUiTemp);
    if (t) return r = TowerDefenseController.toa() ? r.GetMatchingId() : r.SelectInstanceId;
    e = TowerDefenceInstanceByInstanceId_1.configTowerDefenceInstanceByInstanceId.GetConfig(r);
    t = {
        NameTextId: t.PhantomNameTextId,
        TypeIconPath: t.TypeIconPath,
        TypeTextId: t.PhantomTypeTextId,
        IsLocked: !e?.OptionalBuff.includes(n.CurrentSelfPhantomIdInUiTemp) ?? !0
    }, Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "塔防声骸选择界面杂项数据", ["ITowerDefensePhantomOtherData", t], ["instanceId", r]), t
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
    var e, n, r;
    t = [];
    o = ModelManager_1.ModelManager.TowerDefenseModel;
    a = o.GetCurrentPhantomSkillCfgListInBattle();
    l = o.GetCurrentPhantomLevelInBattle();
    i = o.GetCurrentPhantomIdInBattle();
    s = ModelManager_1.ModelManager.GameModeModel.IsMulti;
    _ = s ? l - 1 : 0;
    for ([e, n] of a.entries()) !s && 0 !== e || (r = TowerDefenseController.GetPhantomSkillDescriptionByPhantomId(i) ?? n.Description, t.push(
    {
        Skill: n.Name,
        Description: r,
        DescriptionArgs: o.GetCurrentPhantomSkillDescriptionArgsInBattle(),
        IsUnlock: l > e,
        IsCurrent: e === _
    }));
    return t
};
TowerDefenseController.Bua = (e, n) =>
{
    e = e.Data;
    n = n.Data;
    return e.IsLocked === n.IsLocked ? e.ConfigId - n.ConfigId : e.IsLocked ? 1 : -1
};
TowerDefenseController.HandleOnClickReward = () =>
{
    UiManager_1.UiManager.OpenView("TowerDefenseRewardView", ModelManager_1.ModelManager.TowerDefenseModel.GetPreviewRewardData(), (e, n) =>
    {
        var r = UiManager_1.UiManager.IsViewOpen("TowerDefenseLevelView") ? "TowerDefenseLevelView" : "CommonActivityView";
        UiManager_1.UiManager.IsViewOpen(r) && UiManager_1.UiManager.GetViewByName(r)?.AddChildViewById(n)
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
        UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView"), ModelManager_1.ModelManager.TowerDefenseModel.ResetAllCache()
    })
};
TowerDefenseController.CZs = e =>
{
    TowerDefenseController.HandleSettleViewExit()
};
TowerDefenseController.gZs = e =>
{
    TowerDefenseController.HandleSettleViewRestart(e)
};
TowerDefenseController.mZs = (e, n) =>
{
    TowerDefenseController.CheckInInstanceDungeon() && Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefense", 65, "战斗分数", ["scoreId", e], ["scoreValue", n])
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
    TowerDefenseController.CheckInInstanceDungeon() && (e = ModelManager_1.ModelManager.TowerDefenseModel).DelayedEndNotify && (TowerDefenseController.ERa(e.DelayedEndNotify); e.DelayedEndNotify = void 0)
};
TowerDefenseController.IRa = e =>
{
    TowerDefenseController.CheckInUiFlow() && "EditBattleTeamView" === e && (UiManager_1.UiManager.IsViewOpen("TowerDefencePhantomView") && UiManager_1.UiManager.CloseView("TowerDefencePhantomView"), ModelManager_1.ModelManager.TowerDefenseModel.RoleCfgId2PhantomIdMapCache.clear(), TowerDefenseController.CheckActivityUnlockByMulti() || TowerDefenseController.SetIsUiFlowOpen(!1))
};
TowerDefenseController.y1l = e =>
{
    ModelManager_1.ModelManager.TowerDefenseModel.SetLevelHasClickByInstanceId(e)
};
//# sourceMappingURL=TowerDefenceController.js.map
