"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRoadBookController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityRoadBookData_1 = require("./ActivityRoadBookData"),
    ActivitySubViewRoadBook_1 = require("./View/ActivitySubViewRoadBook");
class ActivityRoadBookController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.AHm = e => {
                var t = ActivityRoadBookController.GetRoadBookData();
                t && (e.T$s && t.RefreshTravelTaskData(e.T$s), e.Ujm && t.RefreshMotorChallengePlayData(e.Ujm),
                    e.ME_ && t.UnlockAreaData(e.ME_), e.SE_ && t.UnlockPhantom(e.SE_), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id))
            }
        }
        OnOpenView(e) {}
        OnRegisterNetEvent() {
            Net_1.Net.Register(15845, this.AHm)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(15845)
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                ActivityRoadBookController.qdi)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                ActivityRoadBookController.qdi)
        }
        OnGetActivityResource(e) {
            return "UiItem_MapThemeHall30"
        }
        OnCreateSubPageComponent(e) {
            return new ActivitySubViewRoadBook_1.ActivitySubViewRoadBook
        }
        OnCreateActivityData(e) {
            return new ActivityRoadBookData_1.ActivityRoadBookData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        static GetRoadBookData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_RoadBookActivity);
            let t = void 0;
            return t = e ? e[0] : t
        }
        static RequestRoadBookLevelUp(t) {
            var e = Protocol_1.Aki.Protocol.Ejm.create();
            Net_1.Net.Call(21018, e, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26469), t?.(!1)) : (e =
                    ActivityRoadBookController.GetRoadBookData()) ? (e.TravelLevel++, t?.(!0), e
                    .RefreshActivityRedDotState(), ActivityRoadBookController.eVl(e)) : t?.(!1) : t?.(!
                    1)
            })
        }
        static RequestMultiRoadBookTaskReward(o) {
            var e;
            o && 0 !== o.length && ((e = Protocol_1.Aki.Protocol.Tjm.create())
                .B6n = o, Net_1.Net.Call(20237, e, e => {
                    if (e)
                        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16940);
                        else {
                            const t = ActivityRoadBookController.GetRoadBookData();
                            t && (o.forEach(e => {
                                t.SetTravelTaskDataDone(e)
                            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RefreshCommonActivityRedDot, t.Id), EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.RoadBookTaskRefresh))
                        }
                }))
        }
        static RequestTakeTaskFinalReward() {
            var e = Protocol_1.Aki.Protocol.Sjm.create();
            Net_1.Net.Call(23917, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17890) : (e =
                        ActivityRoadBookController.GetRoadBookData()) && (e.TaskFinalRewardData
                        .IsReceived = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .RefreshCommonActivityRedDot, e.Id), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.RoadBookTaskRefresh)))
            })
        }
        static RequestMultiTakeMotorChallengeReward(o) {
            var e;
            o && 0 !== o.length && ((e = Protocol_1.Aki.Protocol.Rjm.create())
                .B6n = o, Net_1.Net.Call(24341, e, e => {
                    if (e)
                        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20465);
                        else {
                            const t = ActivityRoadBookController.GetRoadBookData();
                            t && (o.forEach(e => {
                                t.SetMotorChallengeRewardDone(e)
                            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RefreshCommonActivityRedDot, t.Id), EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.RoadBookMotorRefresh))
                        }
                }))
        }
        static eVl(e) {
            UiManager_1.UiManager.IsViewOpen("RoadBookLevelTipsView") || UiManager_1.UiManager.OpenView(
                "RoadBookLevelTipsView", e)
        }
        OnShowActivityFirstUnlockView(e) {
            UiManager_1.UiManager.OpenView("ActivityUnlockTipRoadBookView")
        }
    }(exports.ActivityRoadBookController = ActivityRoadBookController)
    .qdi = (e, t) => {
        var o = ActivityRoadBookController.GetRoadBookData();
        o && o.GetActivityConfig()
            .ExpItemId === e && (o.CanTravelLevelUp() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, o.Id), ActivityRoadBookController.eVl(o))
    };
//# sourceMappingURL=ActivityRoadBookController.js.map
