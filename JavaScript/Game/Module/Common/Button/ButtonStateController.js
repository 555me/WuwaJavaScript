"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ButtonStateController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CHECKGAP = 12e4;
class ButtonStateController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.snm = new Map([
            [0, ModelManager_1.ModelManager.HomeBtnModel]
        ]), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), this.R6t(), this
            .snm?.clear(), this.snm = void 0, !(this.QQs = 0)
    }
    static R6t() {
        void 0 !== this.anm && (TimerSystem_1.RealTimeTimerSystem.Remove(this.anm), this.anm = void 0)
    }
    static P3e() {
        this.R6t(), this.anm = TimerSystem_1.RealTimeTimerSystem.Forever(this.hnm, CHECKGAP, void 0, void 0,
            void 0, !1)
    }
    static RequestBtnState() {
        var e;
        !this.snm || Time_1.Time.ServerTimeStamp - this.QQs <= CHECKGAP || (this.QQs = Time_1.Time
            .ServerTimeStamp, Log_1.Log.CheckInfo() && Log_1.Log.Info("HomeBtn", 87, "向服务器请求按钮状态"), (e =
                new Protocol_1.Aki.Protocol.vrm)
            .jom = [...this.snm.keys()], Net_1.Net.Call(28515, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21010) : e.j7n.forEach(e => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("HomeBtn", 87, "服务器下发按钮状态", [
                            "Type", e.h5n
                        ], ["Enable", e.tWn]);
                        var t = this.snm?.get(e.h5n);
                        t && EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1
                            .EEventName.BtnStateUpdate, e.tWn)
                    }))
            }))
    }
}
exports.ButtonStateController = ButtonStateController, (_a = ButtonStateController)
    .anm = void 0, ButtonStateController.snm = void 0, ButtonStateController.QQs = 0, ButtonStateController.nye =
() => {
        _a.RequestBtnState(), _a.P3e()
    }, ButtonStateController.hnm = () => {
        _a.RequestBtnState()
    };
//# sourceMappingURL=ButtonStateController.js.map
