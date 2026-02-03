"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudUnitRotateMachine = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class AiMiSiHudUnitRotateMachine {
    constructor() {
        this.YawSpeedMin = .02, this.Speed = .002, this.Countdown = 500, this.ljg = 0, this.gU = !1, this._jg = 0, this.ujg = 0, this.cjg = 0, this.CurValue = 0
    }
    Update(t, i) {
        if (!this.gU) return this.ljg = i, !(this.gU = !0);
        let s = i - this.ljg;
        s < -180 ? s += 360 : 180 < s && (s -= 360), this.ljg = i;
        i = s / t, i > this.YawSpeedMin ? this.djg(1) : i < -this.YawSpeedMin ? this.djg(-1) : this.djg(0), i = this.CurValue;
        return this.iSo(t), i !== this.CurValue
    }
    djg(t) {
        this._jg = t
    }
    iSo(t) {
        0 < this.cjg ? (this.cjg -= t, this.cjg <= 0 && (this.cjg = 0)) : this._jg !== this.ujg && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]UI移动", ["dir", this._jg]), this.ujg = this._jg, this.cjg = this.Countdown), this.CurValue !== this.ujg && (this.CurValue < this.ujg ? (this.CurValue += this.Speed * t, this.CurValue > this.ujg && (this.CurValue = this.ujg)) : (this.CurValue -= this.Speed * t, this.CurValue < this.ujg && (this.CurValue = this.ujg)))
    }
}
exports.AiMiSiHudUnitRotateMachine = AiMiSiHudUnitRotateMachine;
//# sourceMappingURL=AiMiSiHudUnitRotateMachine.js.map