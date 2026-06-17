"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    WuWuLogisticsActivityData_1 = require("./WuWuLogisticsActivityData"),
    WuWuLogisticsActivitySubView_1 = require("./WuWuLogisticsActivitySubView");
class WuWuLogisticsActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.hnp = e => {
            var t;
            e && e.vlu && (t = this.GetActivityData()) && (t.UpdateTaskData(e.vlu), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId)
                )
        }, this.lnp = e => {
            var t;
            e && e.vlu && (t = this.GetActivityData()) && (t.UpdateTaskData(e.vlu), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId)
                )
        }, this.pmp = () => {
            var e = this.GetActivityData();
            e && e.HasFirstUnlockPack() && (UiManager_1.UiManager.IsViewOpen("WuWuLogisticsMissionView") ? e
                .SetFirstOpenFalse() : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshCommonActivityRedDot, this.ActivityId))
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(25566, this.hnp), Net_1.Net.Register(16822, this.lnp)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25566), Net_1.Net.UnRegister(16822)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CrossDay, this.pmp)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CrossDay, this.pmp)
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_WuwuLogisticsActivityMain"
    }
    OnCreateSubPageComponent(e) {
        return new WuWuLogisticsActivitySubView_1.WuWuLogisticsActivitySubView
    }
    OnCreateActivityData(e) {
        return this.ActivityId = e.s5n, new WuWuLogisticsActivityData_1.WuWuLogisticsActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    GetActivityData() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId)
    }
    RequestTaskReward(r) {
        var e = Protocol_1.Aki.Protocol.zkC.create();
        e.BVn = r, Net_1.Net.Call(25957, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15800);
                else {
                    var t = this.GetActivityData();
                    if (t) {
                        for (const n of r) {
                            var i = t.GetTaskById(n);
                            i && (i.State = 2)
                        }
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .WuWuLogisticsTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.RefreshCommonActivityRedDot, this.ActivityId), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this
                                .ActivityId)
                    }
                }
        })
    }
    RequestTaskPackageReward(t) {
        var e = Protocol_1.Aki.Protocol.Rip.create();
        e.wip = t, Net_1.Net.Call(22556, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17289) : (e = ModelManager_1
                    .ModelManager.ActivityModel?.GetActivityById(this.ActivityId)) && ((e = e
                        .GetTaskPackById(t)) && (e.HadReward = !0), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .ActivityViewRefreshCurrent, this.ActivityId)))
        })
    }
}
exports.WuWuLogisticsActivityController = WuWuLogisticsActivityController;
//# sourceMappingURL=WuWuLogisticsActivityController.js.map
