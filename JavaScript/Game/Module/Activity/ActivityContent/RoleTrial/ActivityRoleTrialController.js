"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRoleTrialController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController"),
    InstanceDungeonEntranceController_1 = require("../../../InstanceDungeon/InstanceDungeonEntranceController"),
    ItemRewardController_1 = require("../../../ItemReward/ItemRewardController"),
    ItemRewardDefine_1 = require("../../../ItemReward/ItemRewardDefine"),
    ActivityController_1 = require("../../ActivityController"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityRoleTrialData_1 = require("./ActivityRoleTrialData"),
    ActivitySubViewRoleTrial_1 = require("./ActivitySubViewRoleTrial");
class ActivityRoleTrialController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.sma = new Map, this.Y2e = e => {
                if (e)
                    for (const i of ActivityRoleTrialController.CurrentActivityIdList) {
                        var t, r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i);
                        r && r.IsRolePreviewOn() && (t = r.TrialToIdMap.get(e)) && (r.CurrentRoleId = t)
                    }
            }, this.nye = () => {
                for (const t of ActivityRoleTrialController.CurrentActivityIdList) {
                    var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
                    if (e && (e.IsRoleInstanceOn() && !ControllerHolder_1.ControllerHolder.GameModeController
                            .IsInInstance())) {
                        e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetTrialRoleListByTrialActivityId(t);
                        if (!(e && 0 < e.length)) {
                            ActivityController_1.ActivityController.OpenActivityById(t);
                            break
                        }
                    }
                }
            }, this.Hnp = () => {
                for (const t of ActivityRoleTrialController.CurrentActivityIdList) {
                    var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
                    e && this.TryRefreshIsNewMap(e)
                }
            }, this.z2e = e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26075), e = {
                        ButtonTextId: "ConfirmBox_250_ButtonText_0",
                        DescriptionTextId: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !0,
                        OnClickedCallback: function () {
                            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
                                .LeaveInstanceDungeon()
                        }
                    }, ItemRewardController_1.ItemRewardController.OpenExploreRewardView(ItemRewardDefine_1
                        .ROLE_TRIAL_ERROR_RESULT, !1, void 0, void 0, void 0, [e]))
            }
        }
        OnClear() {
            return this.jnp(), super.OnClear()
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(26075, this.z2e)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(26075)
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole, this.Y2e), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.CrossDayZone, this.Hnp)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole, this.Y2e), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.CrossDayZone, this.Hnp)
        }
        TryRefreshIsNewMap(e) {
            this.$np(e.Id);
            var t, r, i = TimeUtil_1.TimeUtil.GetServerTime();
            let n = Number.POSITIVE_INFINITY;
            for ([, [t, r]] of e.RoleBeginEndTimeMap) {
                let e = 0;
                i < t ? e = t : i < r && (e = r), Math.floor(i / TimeUtil_1.TimeUtil.OneDaySeconds) === Math.floor(
                    e / TimeUtil_1.TimeUtil.OneDaySeconds) && e < n && (n = e)
            }
            n < Number.POSITIVE_INFINITY && this.sma?.set(e.Id, TimerSystem_1.RealTimeTimerSystem.Forever(() => {
                this.kOe(e, n)
            }, TimeUtil_1.TimeUtil.InverseMillisecond))
        }
        kOe(e, t) {
            t <= TimeUtil_1.TimeUtil.GetServerTime() && (e.RefreshExData(), e.RefreshIsNewMap(), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnTrialRoleDataChanged, e.Id), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e.Id), this.$np(e.Id),
                this.TryRefreshIsNewMap(e))
        }
        $np(e) {
            var t = this.sma?.get(e);
            t && TimerSystem_1.RealTimeTimerSystem.Has(t) && (t.Remove(), this.sma?.delete(e))
        }
        jnp() {
            if (this.sma) {
                for (const e of this.sma.values()) e && TimerSystem_1.RealTimeTimerSystem.Has(e) && e.Remove();
                this.sma.clear()
            }
        }
        static GetCurrentActivityDataList() {
            return ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_RoleTrialActivity)
        }
        OnGetActivityResource(e) {
            return "UiItem_ActivityRoleTrial"
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewRoleTrial_1.ActivitySubViewRoleTrial
        }
        OnCreateActivityData(e) {
            return new ActivityRoleTrialData_1.ActivityRoleTrialData
        }
        OnOpenView(e) {}
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static RequestRoleInstanceReward(t, r) {
            var e = new Protocol_1.Aki.Protocol.xus;
            e.Q6n = t, Net_1.Net.Call(19752, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24138), e = ModelManager_1
                    .ModelManager.ActivityModel.GetActivityById(r)) && (e.SetRewardStateByRoleId(t, 2),
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 37, "[角色试用活动]试用副本奖励领取成功", [
                        "RoleId", t
                    ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .RefreshCommonActivityRedDot, r))
            })
        }
        static async EnterRoleTrialDungeonDirectly(e, t, r) {
            t = {
                w6n: t,
                Q6n: r
            };
            return ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.jah = t,
                InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(e, [], 0, 0)
        }
        static PushRoleIntroductionViewDone() {
            var e = Protocol_1.Aki.Protocol.Wp_.create();
            Net_1.Net.Send(20531, e)
        }
    }(exports.ActivityRoleTrialController = ActivityRoleTrialController)
    .CurrentActivityIdList = [];
//# sourceMappingURL=ActivityRoleTrialController.js.map
