"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativeShopController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    CumulativeShopData_1 = require("./CumulativeShopData"),
    CumulativeShopSubView_1 = require("./CumulativeShopSubView");
class CumulativeShopController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiView_CumulativeShop"
    }
    OnCreateSubPageComponent(e) {
        return new CumulativeShopSubView_1.CumulativeShopSubView
    }
    OnCreateActivityData(e) {
        return CumulativeShopController.ActivityId = e.s5n, new CumulativeShopData_1.CumulativeShopData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(16280, CumulativeShopController.ConsumptiveTaskInfoNotify), Net_1.Net.Register(20385, CumulativeShopController.$fC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(16280), Net_1.Net.UnRegister(20385)
    }
    static ConsumptiveRewardRequest() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (e) {
            var t = [];
            for (const r of e.TaskDataMap.values()) 0 < (r.DS_?.jm1 ?? 0) && t.push(r.s5n);
            e = Protocol_1.Aki.Protocol.Fm1.create();
            e.w6n = this.ActivityId, e.B6n = t, Net_1.Net.Call(19871, e, e => {
                if (e) {
                    e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19742);
                    var t = this.GetCumulativeShopData();
                    for (const o of e.AXC) {
                        t.TaskDataMap.set(o.s5n, o);
                        var r = ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(o.s5n).TaskTab;
                        let e = t.TaskTabMap.get(r);
                        (e = e || []).includes(o.s5n) || e.push(o.s5n), t.TaskTabMap.set(r, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CumulativeShopTaskRefresh, r)
                    }
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId)
                }
            })
        }
    }
    static GetCumulativeShopData() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId)
    }
    static ConsumptiveActivityInfoRequest() {
        var e = Protocol_1.Aki.Protocol.bM1.create();
        Net_1.Net.Call(20354, e, e => {
            var t = this.GetCumulativeShopData(),
                r = (t.TaskDataMap.clear(), t.TaskTabMap.clear(), e.Vm1.cMs),
                e = e.Vm1.Yma;
            t.TotalScore = e;
            for (const n of r) {
                t.TaskDataMap.set(n.s5n, n);
                var o = ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(n.s5n).TaskTab;
                let e = t.TaskTabMap.get(o);
                (e = e || []).push(n.s5n), t.TaskTabMap.set(o, e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CumulativeShopTaskViewDataRefresh)
        })
    }
}
exports.CumulativeShopController = CumulativeShopController, (_a = CumulativeShopController).ActivityId = 0, CumulativeShopController.ConsumptiveTaskInfoNotify = e => {
    var t = _a.GetCumulativeShopData(),
        r = (t.TaskDataMap.set(e.Ym1.s5n, e.Ym1), ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(e.Ym1.s5n)),
        r = r.TaskTab;
    let o = t.TaskTabMap.get(r);
    (o = o || []).includes(e.Ym1.s5n) || o.push(e.Ym1.s5n), t.TaskTabMap.set(r, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CumulativeShopTaskRefresh, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, _a.ActivityId)
}, CumulativeShopController.$fC = e => {
    _a.GetCumulativeShopData().TotalScore = e.Yma
};
//# sourceMappingURL=CumulativeShopController.js.map