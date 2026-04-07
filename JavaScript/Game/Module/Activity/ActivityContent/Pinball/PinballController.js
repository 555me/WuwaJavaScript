"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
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
                var o = e.Dwu,
                    o = (o && (i.UpdateTaskData(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id)), e.B2C),
                    o = (o && i.UpdateLevelData(o), e.q2C?.fUs);
                if (o && 0 < o.length)
                    for (const t of o) i.UpdateRoleByServerData(t);
                o = e.k2C?.x2C;
                if (o && 0 < o.length)
                    for (const n of o) i.UpdateWeaponData(n);
                o = e.mYC;
                o && i.UpDateLevelFormationData(o)
            }
        }, this.nHC = () => !!this.CheckInPinballBattleDungeon() && (ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(), !0)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(26471, this.dOC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(26471)
    }
    async OnOpenSubView(e, i = 0) {
        return "PinballMainRootView" === e && await this.OpenMainRootView(), Promise.resolve(!1)
    }
    async PinballRoleLevelUpRequestAsync(e, i, o) {
        var t, n = new Protocol_1.Aki.Protocol.ITC,
            n = (n.Q6n = i, n.HTC = o, await Net_1.Net.CallAsync(27722, n));
        if (n) {
            if (n.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return (t = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e)) && (t = t.GetRoleData(i)) && (t.SetLevel(t.GetLevel() + o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballRoleLevelUp, e, i, o)), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(n.Q4n, 16530)
        }
        return !1
    }
    async PinballWeaponWearRequestAsync(e, i, o) {
        var t, n, r = new Protocol_1.Aki.Protocol.bTC,
            r = (r.Q6n = i, r.$TC = o, await Net_1.Net.CallAsync(16326, r));
        return !(!r || (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 16011), 1) : !(r = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e)) || !(e = r.GetRoleData(i)) || (t = e.GetWeaponData(), !(o = r.GetWeaponDataByIncId(o))) || (0 < (n = o.RoleId) && (r = r.GetRoleData(n)) && r.SetWeaponData(o), t && (t.RoleId = n), e.SetWeaponData(o), o.RoleId = i, 0)))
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
    async OpenLevelView(e, i) {
        e = {
            ChildView: "PinballLevelView",
            LevelId: e,
            IsFromInstanceDungeon: i
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e)
    }
    async OpenTowerLevelView(e, i) {
        e = {
            ChildView: "PinballTowerLevelView",
            LevelId: e,
            IsFromInstanceDungeon: i
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e)
    }
    async OpenDailyLevelView(e) {
        e = {
            ChildView: "PinballDailyLevelView",
            IsFromInstanceDungeon: e
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("PinballMainRootView", e)
    }
    async OpenMainRootView(e) {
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
        for (const o of e) i.jTC.push(o);
        e = await Net_1.Net.CallAsync(24987, i);
        if (e) {
            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PinballModel?.RemoveWeaponData(i.jTC), e;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22103)
        }
    }
    RequestWeaponLock(i, o) {
        var e = Protocol_1.Aki.Protocol.hns.create();
        e.b9n = i, e.q9n = o ? 1 : 2, Net_1.Net.Call(15066, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21076) : (o ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemLockSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemUnlockSuccess"), ModelManager_1.ModelManager.PinballModel?.GetWeaponDataByIncId(i)?.SetIsLock(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballWeaponLockChanged, i, o)))
        })
    }
    OpenPinballSmallConfirmBoxView(e) {
        e.CustomPopType = 15, e.CustomResourceId = "UiItem_ComConfirmPopup", ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    ShowBossTips(e) {
        e = {
            BossTypeId: e,
            AddMask: !0,
            CloseTime: this.$rp(5)
        };
        UiManager_1.UiManager.OpenView("PinballBossComingTipsView", e)
    }
    ShowFailureTips(e) {
        e = {
            CloseCallback: e,
            AddMask: !0,
            CloseTime: this.$rp(2)
        };
        UiManager_1.UiManager.OpenView("PinballFailureTipsView", e)
    }
    ShowRoleSkillTips(e) {
        var i = UiManager_1.UiManager.GetViewByName("PinballRoleSkillReleaseTipsView");
        i ? i.AddNewRole(e) : (i = {
            RoleId: e,
            CloseTime: this.$rp(4)
        }, UiManager_1.UiManager.OpenView("PinballRoleSkillReleaseTipsView", i))
    }
    ShowSuccessTips(e) {
        e = {
            CloseCallback: e,
            AddMask: !0,
            CloseTime: this.$rp(1)
        };
        UiManager_1.UiManager.OpenView("PinballSuccessTipsView", e)
    }
    ShowBossSkillTips(e) {
        e = {
            TextId: e,
            CloseTime: this.$rp(6)
        };
        UiManager_1.UiManager.OpenView("PinballBossSkillTipsView", e)
    }
    ShowRoleSkillMaxTips(e) {
        e = {
            RoleId: e,
            CloseTime: this.$rp(3)
        };
        UiManager_1.UiManager.OpenView("PinballRoleSkillMaxTipsView", e)
    }
    ShowLevelStartTips(e, i, o) {
        e = {
            CurWave: e,
            MaxWave: i,
            CloseCallback: o,
            AddMask: !0,
            CloseTime: this.$rp(0)
        };
        UiManager_1.UiManager.OpenView("PinballWaveStartTipsView", e)
    }
    $rp(e) {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.WorldConfigCache?.TipsTime?.get(e)
    }
    LNC(e) {
        if (e instanceof PinballActivityData_1.PinballActivityData) return e
    }
    OnShowActivityFirstUnlockView(e) {
        UiManager_1.UiManager.OpenView("ActivityUnlockTipRoadBookView")
    }
    async RequestTaskReward(e, i, o) {
        var t, e = this.LNC(e);
        e && ((t = Protocol_1.Aki.Protocol.MTC.create()).B6n = [i], t = await Net_1.Net.CallAsync(28425, t)) && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 20344) : (t = {
            s5n: i,
            H6n: Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken,
            lMs: 0,
            j6n: 0
        }, e.UpdateTaskData(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e.Id), o?.()))
    }
    static async PinballTaskOneKeyRewardRequest(e) {
        if (ModelManager_1.ModelManager.PinballModel) {
            var i = ModelManager_1.ModelManager.PinballModel.ActivityData;
            if (i) {
                var o = i.GetClaimableTaskIdList();
                if (0 !== o.length) {
                    var t = Protocol_1.Aki.Protocol.MTC.create(),
                        t = (t.B6n = o, await Net_1.Net.CallAsync(28425, t));
                    if (t)
                        if (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 20344);
                        else {
                            for (const r of o) {
                                var n = {
                                    s5n: r,
                                    H6n: Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken,
                                    lMs: 0,
                                    j6n: 0
                                };
                                i.UpdateTaskData(n)
                            }
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id), e?.()
                        }
                }
            }
        }
    }
    async RequestRankDataList(e) {
        var i, e = this.LNC(e);
        e && (i = Protocol_1.Aki.Protocol.PTC.create(), (i = await Net_1.Net.CallAsync(23466, i)) && i.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (e.SetRankDataList(i.WTC || []), i.KTC && e.SetMyRankData(i.KTC)) : (e.SetRankDataList([]), e.SetMyRankData(void 0)))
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
        var o = ModelManager_1.ModelManager.ActivityModel,
            t = ModelManager_1.ModelManager.PinballModel.GetActivityDataByActivityId(e);
        t && (t = t.GetRoleData(i)) && (t = t.GetConfig()) && (t = t.SubId, o.SaveActivityData(e, t, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY2_ROLE_RED_DOT, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY3_ROLE, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPinballRoleRedDot, i))
    }
}
exports.PinballController = PinballController;
//# sourceMappingURL=PinballController.js.map