"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabFloatCountDownView = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../Core/Common/Time"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
class DollGrabFloatCountDownView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Cce = -0, this.cJt = "", this.mJt = "", this.dJt = "", this.Gjr = !1, this
            .BU0 = e => {
                this.Cce = ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTime / 1e3
            }, this.QN0 = () => {
                this.Gjr = !0
            }, this.XN0 = () => {
                this.Gjr = !1
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnBeforeShow() {
        this.Cce = ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTime / 1e3,
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, this.BU0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachinePause, this.QN0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineResume, this.XN0)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, this.BU0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachinePause, this.QN0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineResume, this.XN0)
    }
    OnTick(e) {
        TickSystem_1.TickSystem.IsPaused || this.Gjr || (this.Cce -= e * Time_1.Time.TimeDilation / 1e3, this
            .Cce = Math.max(this.Cce, 0), this.PYt(), this.SetExtraText(this.mJt, this.dJt, this.cJt))
    }
    PYt() {
        var e = this.Cce,
            t = Math.floor(e % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute),
            t = (this.mJt = (t < 10 ? "0" : "") + t, Math.floor(e % TimeUtil_1.TimeUtil.Minute)),
            t = (this.dJt = (t < 10 ? "0" : "") + t, Math.floor(100 * (e - Math.floor(e))));
        this.cJt = (t < 10 ? "0" : "") + t
    }
    SetExtraText(e, t, i) {
        this.GetText(1)
            ?.SetText(e + `:${t}:` + i)
    }
}
exports.DollGrabFloatCountDownView = DollGrabFloatCountDownView;
//# sourceMappingURL=DollGrabFloatCountDownView.js.map
