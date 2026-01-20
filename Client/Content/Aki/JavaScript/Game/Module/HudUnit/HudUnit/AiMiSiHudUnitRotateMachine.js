"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudUnitRotateMachine = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class AiMiSiHudUnitRotateMachine {
    constructor() {
        this.YawSpeedMin = .02, this.Speed = .002, this.Countdown = 500, this.K4g = 0, this.gU = !1, this.X4g = 0, this.Y4g = 0, this.J4g = 0, this.CurValue = 0
    }
    Update(t, i) {
        if (!this.gU) return this.K4g = i, !(this.gU = !0);
        let s = i - this.K4g;
        s < -180 ? s += 360 : 180 < s && (s -= 360), this.K4g = i;
        i = s / t, i > this.YawSpeedMin ? this.z4g(1) : i < -this.YawSpeedMin ? this.z4g(-1) : this.z4g(0), i = this.CurValue;
        return this.iSo(t), i !== this.CurValue
    }
    z4g(t) {
        this.X4g = t
    }
    iSo(t) {
        0 < this.J4g ? (this.J4g -= t, this.J4g <= 0 && (this.J4g = 0)) : this.X4g !== this.Y4g && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]UI移动", ["dir", this.X4g]), this.Y4g = this.X4g, this.J4g = this.Countdown), this.CurValue !== this.Y4g && (this.CurValue < this.Y4g ? (this.CurValue += this.Speed * t, this.CurValue > this.Y4g && (this.CurValue = this.Y4g)) : (this.CurValue -= this.Speed * t, this.CurValue < this.Y4g && (this.CurValue = this.Y4g)))
    }
}
exports.AiMiSiHudUnitRotateMachine = AiMiSiHudUnitRotateMachine;
//# sourceMappingURL=AiMiSiHudUnitRotateMachine.js.map