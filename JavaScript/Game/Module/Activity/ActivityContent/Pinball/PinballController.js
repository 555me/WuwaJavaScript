"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    PinballActivityData_1 = require("./PinballActivityData"),
    PinballDefine_1 = require("./PinballDefine"),
    PinballActivitySubView_1 = require("./View/PinballActivitySubView");
class PinballController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.dOC = e => {
            var i = ModelManager_1.ModelManager.PinballModel.ActivityData;
            if (i) {
                var t = e.Dwu,
                    t = (t && (i.UpdateTaskData(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id)), e.B2C),
                    t = (t && (i.UpdateLevelData(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id)), e.q2C?.fUs);
                if (t && 0 < t.length)
                    for (const n of t) i.UpdateRoleByServerData(n);
                t = e.k2C?.x2C;
                if (t && 0 < t.length)
                    for (const r of t) i.UpdateWeaponData(r);
                t = e.mYC;
                t && i.UpDateLevelFormationData(t), i.UpdateRoleWeaponRedDot()
            }
        }, this.Fgp = e => {
            var i, t = ModelManager_1.ModelManager.PinballModel?.ActivityData;
            t && (i = t.GetPreGuideQuestIds())?.length && (0 === e || i.includes(e)) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
        }, this.nHC = () => !!this.CheckInPinballBattleDungeon() && (ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(), !0)
    }
    hCp() {
        return !!ModelManager_1.ModelManager.GameModeModel?.IsMulti && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("PinballMultiTips"), !0)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(26471, this.dOC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(26471)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestRedDotStateChange, this.Fgp)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestRedDotStateChange, this.Fgp)
    }
    async OnOpenSubView(e, i = 0) {
        return "PinballMainRootView" === e && await this.OpenMainRootView(), Promise.resolve(!1)
    }
    async PinballRoleLevelUpRequestAsync(e, i, t) {
        var n, r = new Protocol_1.Aki.Protocol.ITC,
            r = (r.Q6n = i, r.HTC = t, await Net_1.Net.CallAsync(27722, r));
        if (r) {
            if (r.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return (n = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e)) && (n = n.GetRoleData(i)) && (n.SetLevel(n.GetLevel() + t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballRoleLevelUp, e, i, t)), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 16530)
        }
        return !1
    }
    async PinballWeaponWearRequestAsync(e, i, t) {
        var n, r, o = new Protocol_1.Aki.Protocol.bTC,
            o = (o.Q6n = i, o.$TC = t, await Net_1.Net.CallAsync(16326, o));
        return !(!o || (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 16011), 1) : !(o = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e)) || !(e = o.GetRoleData(i)) || (n = e.GetWeaponData(), !(t = o.GetWeaponDataByIncId(t))) || ((o = 0 < (r = t.RoleId) ? o.GetRoleData(r) : void 0) && o.SetWeaponData(n), e.SetWeaponData(t), t.RoleId = i, n && (n.RoleId = r), 0)))
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityCatapultStoryGuide"
    }
    OnCreateSubPageComponent(e) {
        return new PinballActivitySubView_1.PinballActivitySubView
    }
    OnCreateActivityData(e) {
        return new PinballActivityData_1.PinballActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    async OpenLevelViewByType(e, i) {
        var t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(e);
        if (!t) return !1;
        switch (t.Type) {
            case 3:
                return this.OpenTowerLevelView(e, i);
            case 4:
                return this.OpenDailyLevelView(i);
            default:
                return this.OpenLevelView(e, i)
        }
    }
    async OpenLevelView(e, i) {
        return !this.hCp() && (e = {
            ChildView: "PinballLevelView",
            LevelId: e,
            IsFromInstanceDungeon: i
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e))
    }
    async OpenTowerLevelView(e, i) {
        return !this.hCp() && (e = {
            ChildView: "PinballTowerLevelView",
            LevelId: e,
            IsFromInstanceDungeon: i
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e))
    }
    async OpenDailyLevelView(e) {
        return !this.hCp() && (e = {
            ChildView: "PinballDailyLevelView",
            IsFromInstanceDungeon: e
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e))
    }
    async OpenMainRootView(e) {
        if (this.hCp()) return !1;
        let i = e;
        return i = i || {
            ChildView: "PinballMainView"
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", i)
    }
    async OpenMonsterDetailView(e) {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMonsterDetailView", e)
    }
    async RequestWeaponDecompose(e) {
        var i = Protocol_1.Aki.Protocol.RTC.create();
        i.jTC = [];
        for (const t of e) i.jTC.push(t);
        e = await Net_1.Net.CallAsync(24987, i);
        if (e) {
            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PinballModel?.RemoveWeaponData(i.jTC), e;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22103)
        }
    }
    RequestWeaponLock(i, t) {
        var e = Protocol_1.Aki.Protocol.hns.create();
        e.b9n = i, e.q9n = t ? 1 : 2, Net_1.Net.Call(15066, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21076) : (t ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemLockSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemUnlockSuccess"), ModelManager_1.ModelManager.PinballModel?.GetWeaponDataByIncId(i)?.SetIsLock(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballWeaponLockChanged, i, t)))
        })
    }
    OpenPinballSmallConfirmBoxView(e) {
        e.CustomPopType = 15, e.CustomResourceId = "UiItem_ComConfirmPopup", ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    ShowBossTips(e) {
        e = {
            BossTypeId: e,
            AddMask: !0,
            CloseTime: this.Mup(5)
        };
        UiManager_1.UiManager.OpenView("PinballBossComingTipsView", e)
    }
    ShowFailureTips(i) {
        this.wCp();
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.WorldConfigCache?.SettleDelay ?? 0;
        TimerSystem_1.TimerSystem.Delay(() => {
            var e = {
                CloseCallback: i,
                AddMask: !0,
                CloseTime: this.Mup(2)
            };
            UiManager_1.UiManager.OpenView("PinballFailureTipsView", e)
        }, e)
    }
    ShowRoleSkillTips(e, i) {
        var t = UiManager_1.UiManager.GetViewByName("PinballRoleSkillReleaseTipsView");
        t ? t.AddNewRole(e) : (t = {
            RoleId: e,
            CloseTime: this.Mup(4),
            CloseCallback: i
        }, UiManager_1.UiManager.OpenView("PinballRoleSkillReleaseTipsView", t))
    }
    ShowSuccessTips(i) {
        this.wCp();
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.WorldConfigCache?.SettleDelay ?? 0;
        TimerSystem_1.TimerSystem.Delay(() => {
            var e = {
                CloseCallback: i,
                AddMask: !0,
                CloseTime: this.Mup(1)
            };
            UiManager_1.UiManager.OpenView("PinballSuccessTipsView", e)
        }, e)
    }
    wCp() {
        UiManager_1.UiManager.GetViewByName("CommonGameMainView")?.SetMaskItemActive(!0)
    }
    ShowBossSkillTips(e) {
        e = {
            TextId: e,
            CloseTime: this.Mup(6)
        };
        UiManager_1.UiManager.OpenView("PinballBossSkillTipsView", e)
    }
    ShowRoleSkillMaxTips(e) {
        e = {
            RoleId: e,
            CloseTime: this.Mup(3),
            MoveToBehind: !0
        };
        UiManager_1.UiManager.OpenView("PinballRoleSkillMaxTipsView", e)
    }
    ShowLevelStartTips(e, i, t) {
        e = {
            CurWave: e,
            MaxWave: i,
            CloseCallback: t,
            AddMask: !0,
            CloseTime: this.Mup(0)
        };
        UiManager_1.UiManager.OpenView("PinballWaveStartTipsView", e)
    }
    Mup(e) {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.WorldConfigCache?.TipsTime?.get(e)
    }
    LNC(e) {
        if (e instanceof PinballActivityData_1.PinballActivityData) return e
    }
    OnShowActivityFirstUnlockView(e) {
        UiManager_1.UiManager.OpenView("ActivityUnlockTipCatapultStoryView")
    }
    async RequestTaskReward(e, i, t) {
        await this.RequestTaskRewardByTaskIds(e, [i], t)
    }
    async RequestTaskRewardByTaskIds(e, i, t) {
        var n = this.LNC(e);
        if (n) {
            e = i.filter(e => 0 < e);
            if (0 !== e.length) {
                i = Protocol_1.Aki.Protocol.MTC.create(), i = (i.B6n = e, await Net_1.Net.CallAsync(28425, i));
                if (i)
                    if (i.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(i.Q4n, 20344);
                    else {
                        for (const o of e) {
                            var r = n.GetTaskDataById(o),
                                r = {
                                    s5n: o,
                                    H6n: Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken,
                                    lMs: r?.Current ?? r?.Data?.lMs ?? 0,
                                    j6n: r?.Target ?? r?.Data?.j6n ?? 0
                                };
                            n.UpdateTaskData(r)
                        }
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, n.Id), t?.()
                    }
            }
        }
    }
    async RequestRankDataList(e) {
        var i, e = this.LNC(e);
        e && (i = Protocol_1.Aki.Protocol.PTC.create(), i = await Net_1.Net.CallAsync(23466, i)) && (i.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_PinballTowerRankCd ? i.KTC && e.SetMyRankData(i.KTC) : i.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_PinballNoFriend || i.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_PinballRankDataEmpty ? (e.SetRankDataList([]), e.SetMyRankData(void 0)) : i.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e.SetRankDataList(i.WTC || []), i.KTC) && e.SetMyRankData(i.KTC))
    }
    async RequestMyRankData(e) {
        await this.RequestRankDataList(e)
    }
    OpenConfirmBackWorld() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(254);
        e.FunctionMap.set(2, this.nHC), this.OpenPinballSmallConfirmBoxView(e)
    }
    CheckInPinballBattleDungeon() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 45 !== e.InstSubType)
    }
    CheckToSetRoleRedDotAsRead(e, i) {
        return !!ModelManager_1.ModelManager.PinballModel.GetRoleRedDot(e, i) && (this.SetRoleRedDotAsRead(e, i), !0)
    }
    SetRoleRedDotAsRead(e, i) {
        var t = ModelManager_1.ModelManager.ActivityModel,
            n = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e);
        n && (n = n.GetRoleData(i)) && (n = n.GetConfig()) && (n = n.SubId, t.SaveActivityData(e, n, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY2_ROLE_RED_DOT, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY3_ROLE, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballRoleRedDot, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e))
    }
    OpenBubbleView(e) {
        UiManager_1.UiManager.IsViewOpen("PinballBubbleView") ? e.SetResult() : UiManager_1.UiManager.OpenView("PinballBubbleView", e)
    }
}
exports.PinballController = PinballController;
//# sourceMappingURL=PinballController.js.map