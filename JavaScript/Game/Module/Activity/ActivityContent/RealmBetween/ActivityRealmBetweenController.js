"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRealmBetweenController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityRealmBetweenData_1 = require("./ActivityRealmBetweenData"),
    ActivitySubViewRealmBetween_1 = require("./View/ActivitySubViewRealmBetween");
class ActivityRealmBetweenController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.Ll0 = e => {
                var t = ActivityRealmBetweenController.GetRealmBetweenData();
                t && (e.T$s && t.RefreshTravelTaskData(e.T$s), e.Ujm && t.RefreshMotorChallengePlayData(e.Ujm),
                    e.ME_ && t.UnlockAreaData(e.ME_), e.SE_ && t.UnlockPhantom(e.SE_), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id))
            }
        }
        OnOpenView(e) {}
        OnRegisterNetEvent() {
            Net_1.Net.Register(24269, this.Ll0)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(24269)
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                ActivityRealmBetweenController.qdi)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                ActivityRealmBetweenController.qdi)
        }
        OnGetActivityResource(e) {
            return "UiItem_MapThemeHall30"
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewRealmBetween_1.ActivitySubViewRealmBetween
        }
        OnCreateActivityData(e) {
            return new ActivityRealmBetweenData_1.ActivityRealmBetweenData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static GetRealmBetweenData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_RealmBetween);
            let t = void 0;
            return t = e ? e[0] : t
        }
        static RequestRealmBetweenLevelUp(t) {
            var e = Protocol_1.Aki.Protocol.AJp.create();
            Net_1.Net.Call(22109, e, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15007), t?.(!1)) : (e =
                        ActivityRealmBetweenController.GetRealmBetweenData()) ? (e.TravelLevel++, t?.(!0), e
                        .RefreshActivityRedDotState(), ActivityRealmBetweenController.eVl(e)) : t?.(!1) : t
                    ?.(!1)
            })
        }
        static RequestMultiRealmBetweenTaskReward(n) {
            var e;
            n && 0 !== n.length && ((e = Protocol_1.Aki.Protocol.DJp.create())
                .B6n = n, Net_1.Net.Call(16983, e, e => {
                    if (e)
                        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24647);
                        else {
                            const t = ActivityRealmBetweenController.GetRealmBetweenData();
                            t && (n.forEach(e => {
                                t.SetTravelTaskDataDone(e)
                            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RefreshCommonActivityRedDot, t.Id), EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.RealmBetweenTaskRefresh))
                        }
                }))
        }
        static RequestTakeTaskFinalReward() {
            var e = Protocol_1.Aki.Protocol.bJp.create();
            Net_1.Net.Call(17115, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29695) : (e =
                        ActivityRealmBetweenController.GetRealmBetweenData()) && (e.TaskFinalRewardData
                        .IsReceived = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .RefreshCommonActivityRedDot, e.Id), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.RealmBetweenTaskRefresh)))
            })
        }
        static eVl(e) {
            UiManager_1.UiManager.IsViewOpen("RealmBetweenLevelTipsView") || UiManager_1.UiManager.OpenView(
                "RealmBetweenLevelTipsView", e)
        }
        static RequestMultiMotorChallengeReward(n) {
            var e;
            n && 0 !== n.length && ((e = Protocol_1.Aki.Protocol.BJp.create())
                .B6n = n, Net_1.Net.Call(21003, e, e => {
                    if (e)
                        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24429);
                        else {
                            const t = ActivityRealmBetweenController.GetRealmBetweenData();
                            t && (n.forEach(e => {
                                t.SetMotorChallengeRewardDone(e)
                            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RefreshCommonActivityRedDot, t.Id), EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.RealmBetweenMotorRefresh))
                        }
                }))
        }
        OnShowActivityFirstUnlockView(e) {
            UiManager_1.UiManager.OpenView("ActivityUnlockTipRealmBetweenView")
        }
    }(exports.ActivityRealmBetweenController = ActivityRealmBetweenController)
    .qdi = (e, t) => {
        var n = ActivityRealmBetweenController.GetRealmBetweenData();
        n && n.GetActivityConfig()
            .ExpItemId === e && (n.CanTravelLevelUp() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, n.Id), ActivityRealmBetweenController.eVl(n))
    };
//# sourceMappingURL=ActivityRealmBetweenController.js.map
