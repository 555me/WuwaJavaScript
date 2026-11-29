"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
PinballActivityData_1 = require("./PinballActivityData");
PinballDefine_1 = require("./PinballDefine");
PinballActivitySubView_1 = require("./View/PinballActivitySubView");
class PinballController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.A4C = e =>
        {
            var i = ModelManager_1.ModelManager.PinballModel.ActivityData;
            if (i)
            {
                var n = e.Dwu;
                n = (n && (i.UpdateTaskData(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id)), e.oNC);
                n = (n && (i.UpdateLevelData(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id)), e.sNC?.fUs);
                if (n && 0 < n.length)
                    for (const t of n) i.UpdateRoleByServerData(t);
                n = e.nNC?.rNC;
                if (n && 0 < n.length)
                    for (const r of n) i.UpdateWeaponData(r);
                n = e.frp;
                n && i.UpDateLevelFormationData(n), i.UpdateRoleWeaponRedDot()
            }
        };
        this.E3p = e =>
        {
            var i;
            n = ModelManager_1.ModelManager.PinballModel?.ActivityData;
            n && (i = n.GetPreGuideQuestIds())?.length && (0 === e || i.includes(e)) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, n.Id)
        };
        this.ZQC = () => !!this.CheckInPinballBattleDungeon() && (ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(), !0)
    }
    n$p()
    {
        return !!ModelManager_1.ModelManager.GameModeModel?.IsMulti && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("PinballMultiTips"), !0)
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(18634; this.A4C)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(18634)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestRedDotStateChange; this.E3p)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestRedDotStateChange; this.E3p)
    }
    async OnOpenSubView(e; i = 0)
    {
        return "PinballMainRootView" === e && await this.OpenMainRootView(), Promise.resolve(!1)
    }
    async PinballRoleLevelUpRequestAsync(e, i, n)
    {
        var t;
        r = new Protocol_1.Aki.Protocol.XwC;
        r = (r.Q6n = i; r.dPC = n, await Net_1.Net.CallAsync(25519, r));
        if (r)
        {
            if (r.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return (t = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e)) && (t = t.GetRoleData(i)) && (t.SetLevel(t.GetLevel() + n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballRoleLevelUp, e, i, n)), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 26140)
        }
        return !1
    }
    async PinballWeaponWearRequestAsync(e, i, n)
    {
        var t, r;
        a = new Protocol_1.Aki.Protocol.ZwC;
        a = (a.Q6n = i; a.gPC = n, await Net_1.Net.CallAsync(15280, a));
        return !(!a || (a.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Q4n, 23816), 1) : !(a = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e)) || !(e = a.GetRoleData(i)) || (t = e.GetWeaponData(), !(n = a.GetWeaponDataByIncId(n))) || ((a = 0 < (r = n.RoleId) ? a.GetRoleData(r) : void 0) && a.SetWeaponData(t); e.SetWeaponData(n); n.RoleId = i, t && (t.RoleId = r), 0)))
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityCatapultStoryGuide"
    }
    OnCreateSubPageComponent(e)
    {
        return new PinballActivitySubView_1.PinballActivitySubView
    }
    OnCreateActivityData(e)
    {
        return new PinballActivityData_1.PinballActivityData
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    async OpenLevelViewByType(e, i)
    {
        var n = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(e);
        if (!n) return !1;
        switch (n.Type)
        {
            case 3:
                return this.OpenTowerLevelView(e, i);
            case 4:
                return this.OpenDailyLevelView(i);
            default:
                return this.OpenLevelView(e, i)
        }
    }
    async OpenLevelView(e, i)
    {
        return !this.n$p() && (e = {
            ChildView: "PinballLevelView",
            LevelId: e,
            IsFromInstanceDungeon: i
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e))
    }
    async OpenTowerLevelView(e, i)
    {
        return !this.n$p() && (e = {
            ChildView: "PinballTowerLevelView",
            LevelId: e,
            IsFromInstanceDungeon: i
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e))
    }
    async OpenDailyLevelView(e)
    {
        return !this.n$p() && (e = {
            ChildView: "PinballDailyLevelView",
            IsFromInstanceDungeon: e
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e))
    }
    async OpenMainRootView(e)
    {
        if (this.n$p()) return !1;
        let i = e;
        return i = i ||
        {
            ChildView: "PinballMainView"
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", i)
    }
    async OpenMonsterDetailView(e)
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMonsterDetailView", e)
    }
    async RequestWeaponDecompose(e)
    {
        var i = Protocol_1.Aki.Protocol.zwC.create();
        i.mPC = [];
        for (const n of e) i.mPC.push(n);
        e = await Net_1.Net.CallAsync(18682, i);
        if (e)
        {
            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PinballModel?.RemoveWeaponData(i.mPC), e;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23618)
        }
    }
    RequestWeaponLock(i, n)
    {
        var e = Protocol_1.Aki.Protocol.hns.create();
        e.b9n = i;
        e.q9n = n ? 1 : 2, Net_1.Net.Call(15008, e; e =>
        {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21764) : (n ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemLockSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemUnlockSuccess"), ModelManager_1.ModelManager.PinballModel?.GetWeaponDataByIncId(i)?.SetIsLock(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballWeaponLockChanged, i, n)))
        })
    }
    OpenPinballSmallConfirmBoxView(e)
    {
        e.CustomPopType = 15;
        e.CustomResourceId = "UiItem_ComConfirmPopup", ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    ShowBossTips(e)
    {
        e = {
            BossTypeId: e,
            AddMask: !0,
            CloseTime: this.WLp(5)
        };
        UiManager_1.UiManager.OpenView("PinballBossComingTipsView", e)
    }
    ShowFailureTips(i)
    {
        this.WWp();
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.WorldConfigCache?.SettleDelay ?? 0;
        TimerSystem_1.TimerSystem.Delay(() =>
        {
            var e = {
                CloseCallback: i,
                AddMask: !0,
                CloseTime: this.WLp(2)
            };
            UiManager_1.UiManager.OpenView("PinballFailureTipsView", e)
        }, e)
    }
    ShowRoleSkillTips(e, i)
    {
        var n = UiManager_1.UiManager.GetViewByName("PinballRoleSkillReleaseTipsView");
        n ? n.AddNewRole(e) : (n = {
            RoleId: e,
            CloseTime: this.WLp(4),
            CloseCallback: i
        }, UiManager_1.UiManager.OpenView("PinballRoleSkillReleaseTipsView", n))
    }
    ShowSuccessTips(i)
    {
        this.WWp();
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.WorldConfigCache?.SettleDelay ?? 0;
        TimerSystem_1.TimerSystem.Delay(() =>
        {
            var e = {
                CloseCallback: i,
                AddMask: !0,
                CloseTime: this.WLp(1)
            };
            UiManager_1.UiManager.OpenView("PinballSuccessTipsView", e)
        }, e)
    }
    WWp()
    {
        UiManager_1.UiManager.GetViewByName("CommonGameMainView")?.SetMaskItemActive(!0)
    }
    ShowBossSkillTips(e)
    {
        e = {
            TextId: e,
            CloseTime: this.WLp(6)
        };
        UiManager_1.UiManager.OpenView("PinballBossSkillTipsView", e)
    }
    ShowRoleSkillMaxTips(e)
    {
        e = {
            RoleId: e,
            CloseTime: this.WLp(3),
            MoveToBehind: !0
        };
        UiManager_1.UiManager.OpenView("PinballRoleSkillMaxTipsView", e)
    }
    ShowLevelStartTips(e, i, n)
    {
        e = {
            CurWave: e,
            MaxWave: i,
            CloseCallback: n,
            AddMask: !0,
            CloseTime: this.WLp(0)
        };
        UiManager_1.UiManager.OpenView("PinballWaveStartTipsView", e)
    }
    WLp(e)
    {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.WorldConfigCache?.TipsTime?.get(e)
    }
    r6C(e)
    {
        if (e instanceof PinballActivityData_1.PinballActivityData) return e
    }
    OnShowActivityFirstUnlockView(e)
    {
        UiManager_1.UiManager.OpenView("ActivityUnlockTipCatapultStoryView")
    }
    async RequestTaskReward(e, i, n)
    {
        await this.RequestTaskRewardByTaskIds(e, [i], n)
    }
    async RequestTaskRewardByTaskIds(e, i, n)
    {
        var t = this.r6C(e);
        if (t)
        {
            e = i.filter(e => 0 < e);
            if (0 !== e.length)
            {
                i = Protocol_1.Aki.Protocol.KwC.create();
                i = (i.B6n = e, await Net_1.Net.CallAsync(15449, i));
                if (i)
                    if (i.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(i.Q4n, 29562);
                    else
                    {
                        for (const o of e)
                        {
                            var r = t.GetTaskDataById(o);
                            a = Protocol_1.Aki.Protocol.Dwu.create();
                            a.s5n = o;
                            a.H6n = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken;
                            a.lMs = r?.Current ?? r?.Data?.lMs ?? 0;
                            a.j6n = r?.Target ?? r?.Data?.j6n ?? 0, t.UpdateTaskData(a)
                        }
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id), n?.()
                    }
            }
        }
    }
    async RequestRankDataList(e)
    {
        var i;
        e = this.r6C(e);
        e && (i = Protocol_1.Aki.Protocol.tPC.create(); i = await Net_1.Net.CallAsync(15291, i)) && (i.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_PinballTowerRankCd ? i.CPC && e.SetMyRankData(i.CPC) : i.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_PinballNoFriend || i.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_PinballRankDataEmpty ? (e.SetRankDataList([]); e.SetMyRankData(void 0)) : i.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e.SetRankDataList(i.fPC || []), i.CPC) && e.SetMyRankData(i.CPC))
    }
    async RequestMyRankData(e)
    {
        await this.RequestRankDataList(e)
    }
    OpenConfirmBackWorld()
    {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(254);
        e.FunctionMap.set(2; this.ZQC);
        this.OpenPinballSmallConfirmBoxView(e)
    }
    CheckInPinballBattleDungeon()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 45 !== e.InstSubType)
    }
    CheckToSetRoleRedDotAsRead(e, i)
    {
        return !!ModelManager_1.ModelManager.PinballModel.GetRoleRedDot(e, i) && (this.SetRoleRedDotAsRead(e, i), !0)
    }
    SetRoleRedDotAsRead(e, i)
    {
        var n = ModelManager_1.ModelManager.ActivityModel;
        t = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e);
        t && (t = t.GetRoleData(i)) && (t = t.GetConfig()) && (t = t.SubId, n.SaveActivityData(e, t, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY2_ROLE_RED_DOT, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY3_ROLE, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballRoleRedDot, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e))
    }
    OpenBubbleView(e)
    {
        UiManager_1.UiManager.IsViewOpen("PinballBubbleView") ? e.SetResult() : UiManager_1.UiManager.OpenView("PinballBubbleView", e)
    }
}
exports.PinballController = PinballController;
//# sourceMappingURL=PinballController.js.map
