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
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    WuWuLogisticsActivityData_1 = require("./WuWuLogisticsActivityData"),
    WuWuLogisticsActivitySubView_1 = require("./WuWuLogisticsActivitySubView");
class WuWuLogisticsActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.WzC = e => {
            var t;
            e && e.vlu && (t = this.GetActivityData()) && (t.UpdateTaskData(e.vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId))
        }, this.KzC = e => {
            var t;
            e && e.vlu && (t = this.GetActivityData()) && (t.UpdateTaskData(e.vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId))
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(29443, this.WzC), Net_1.Net.Register(18233, this.KzC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29443), Net_1.Net.UnRegister(18233)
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
    RequestTaskReward(n) {
        var e = Protocol_1.Aki.Protocol.KUC.create();
        e.BVn = n, Net_1.Net.Call(24234, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28839);
                else {
                    var t = this.GetActivityData();
                    if (t) {
                        for (const r of n) {
                            var i = t.GetTaskById(r);
                            i && (i.State = 2)
                        }
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId)
                    }
                }
        })
    }
    RequestTaskPackageReward(t) {
        var e = Protocol_1.Aki.Protocol.LXC.create();
        e.PXC = t, Net_1.Net.Call(22139, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21365) : (e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.ActivityId)) && ((e = e.GetTaskPackById(t)) && (e.HadReward = !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId)))
        })
    }
}
exports.WuWuLogisticsActivityController = WuWuLogisticsActivityController;
//# sourceMappingURL=WuWuLogisticsActivityController.js.map