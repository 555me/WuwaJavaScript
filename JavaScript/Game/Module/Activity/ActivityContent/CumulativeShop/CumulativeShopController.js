"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativeShopController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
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
        Net_1.Net.Register(25984, CumulativeShopController.ConsumptiveTaskInfoNotify), Net_1.Net.Register(27520,
            CumulativeShopController.gvC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25984), Net_1.Net.UnRegister(27520)
    }
    static ConsumptiveRewardRequest(e) {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (t) {
            var o = t.TaskTabMap.get(e);
            if (o) {
                var r = [];
                for (const i of o) 0 < (t.TaskDataMap.get(i)
                    ?.DS_?.jm1 ?? 0) && r.push(i);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95,
                    "[Consumptive] ConsumptiveRewardRequest", ["taskTab", e], ["taskIds", r]);
                o = Protocol_1.Aki.Protocol.Fm1.create();
                o.w6n = this.ActivityId, o.B6n = r, Net_1.Net.Call(21069, o, e => {
                    if (e) {
                        e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckDebug() && Log_1
                            .Log.Debug("Activity", 95, "[Consumptive] response error", ["errorCode",
                                e.Q4n
                            ]), ControllerHolder_1.ControllerHolder.ErrorCodeController
                            .OpenErrorCodeTipView(e.Q4n, 20641));
                        var t = this.GetCumulativeShopData();
                        for (const r of e.Bip) {
                            t.TaskDataMap.set(r.s5n, r);
                            var o = ConfigManager_1.ConfigManager.CumulativeShopConfig
                                .GetCumulativeShopTaskConfig(r.s5n)
                                .TaskTab;
                            let e = t.TaskTabMap.get(o);
                            (e = e || [])
                            .includes(r.s5n) || e.push(r.s5n), t.TaskTabMap.set(o, e), EventSystem_1
                                .EventSystem.Emit(EventDefine_1.EEventName.CumulativeShopTaskRefresh, o)
                        }
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .RefreshCommonActivityRedDot, this.ActivityId)
                    } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95,
                        "[Consumptive] response is null")
                })
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95,
                "[Consumptive] tabTaskIds not found", ["taskTab", e])
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[Consumptive] activityData not found",
            ["activityId", this.ActivityId])
    }
    static GetCumulativeShopData() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId)
    }
    static ConsumptiveActivityInfoRequest() {
        var e = Protocol_1.Aki.Protocol.bM1.create();
        Net_1.Net.Call(23933, e, e => {
            var t = this.GetCumulativeShopData(),
                o = (t.TaskDataMap.clear(), t.TaskTabMap.clear(), e.Vm1.cMs),
                e = e.Vm1.Yma;
            t.TotalScore = e;
            for (const i of o) {
                t.TaskDataMap.set(i.s5n, i);
                var r = ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(i
                        .s5n)
                    .TaskTab;
                let e = t.TaskTabMap.get(r);
                (e = e || [])
                .push(i.s5n), t.TaskTabMap.set(r, e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CumulativeShopTaskViewDataRefresh)
        })
    }
    static ConsumptiveActivityScoreRequest() {
        var e = Protocol_1.Aki.Protocol.USp.create();
        e.w6n = this.ActivityId, Net_1.Net.Call(18594, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22210) : (this
                    .GetCumulativeShopData()
                    .TotalScore = e.Yma, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .ActivityViewRefreshCurrent, this.ActivityId)))
        })
    }
}
exports.CumulativeShopController = CumulativeShopController, (_a = CumulativeShopController)
    .ActivityId = 0, CumulativeShopController.ConsumptiveTaskInfoNotify = e => {
        var t = _a.GetCumulativeShopData(),
            o = (t.TaskDataMap.set(e.Ym1.s5n, e.Ym1), ConfigManager_1.ConfigManager.CumulativeShopConfig
                .GetCumulativeShopTaskConfig(e.Ym1.s5n)),
            o = o.TaskTab;
        let r = t.TaskTabMap.get(o);
        (r = r || [])
        .includes(e.Ym1.s5n) || r.push(e.Ym1.s5n), t.TaskTabMap.set(o, r), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.CumulativeShopTaskRefresh, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, _a.ActivityId)
    }, CumulativeShopController.gvC = e => {
        var t = _a.GetCumulativeShopData();
        void 0 !== t && (t.TotalScore = e.Yma, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .ActivityViewRefreshCurrent, _a.ActivityId))
    };
//# sourceMappingURL=CumulativeShopController.js.map
