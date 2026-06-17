"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourTimerView = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    ONE_HUNDRED = 100;
class MotorParkourTimerView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.JTf = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.JTf = this.OpenParam
    }
    OnTick(i) {
        var e, t, r;
        0 !== this.JTf && (r = (TimeUtil_1.TimeUtil.GetServerStopTimeStamp() - this.JTf) * TimeUtil_1.TimeUtil
            .Millisecond, 0 !== Time_1.Time.FlowTimeDilation) && (e = ((e = Math.floor(r % TimeUtil_1
                .TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + e, t = ((t = Math.floor(r %
                TimeUtil_1.TimeUtil.Minute)) < 10 ? "0" : "") + t, r = ((r = Math.floor((r - Math.floor(
                r)) * ONE_HUNDRED)) < 10 ? "0" : "") + r, this.GetText(0)
            ?.SetText(e + `:${t}:` + r))
    }
}
exports.MotorParkourTimerView = MotorParkourTimerView;
//# sourceMappingURL=MotorParkourTimerView.js.map
