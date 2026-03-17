"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudUnitRotateMachine = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class AiMiSiHudUnitRotateMachine {
    constructor() {
        this.YawSpeedMin = .02, this.Speed = .002, this.Countdown = 500, this.tHg = 0, this.gU = !1, this.hiC = 0, this.liC = 0, this._iC = 0, this.CurValue = 0
    }
    Update(t, i) {
        if (!this.gU) return this.tHg = i, !(this.gU = !0);
        let s = i - this.tHg;
        s < -180 ? s += 360 : 180 < s && (s -= 360), this.tHg = i;
        i = s / t, i > this.YawSpeedMin ? this.uiC(1) : i < -this.YawSpeedMin ? this.uiC(-1) : this.uiC(0), i = this.CurValue;
        return this.iSo(t), i !== this.CurValue
    }
    uiC(t) {
        this.hiC = t
    }
    iSo(t) {
        0 < this._iC ? (this._iC -= t, this._iC <= 0 && (this._iC = 0)) : this.hiC !== this.liC && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]UI移动", ["dir", this.hiC]), this.liC = this.hiC, this._iC = this.Countdown), this.CurValue !== this.liC && (this.CurValue < this.liC ? (this.CurValue += this.Speed * t, this.CurValue > this.liC && (this.CurValue = this.liC)) : (this.CurValue -= this.Speed * t, this.CurValue < this.liC && (this.CurValue = this.liC)))
    }
}
exports.AiMiSiHudUnitRotateMachine = AiMiSiHudUnitRotateMachine;
//# sourceMappingURL=AiMiSiHudUnitRotateMachine.js.map