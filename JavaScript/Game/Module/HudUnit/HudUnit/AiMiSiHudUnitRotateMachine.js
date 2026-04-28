"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudUnitRotateMachine = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class AiMiSiHudUnitRotateMachine {
    constructor() {
        this.YawSpeedMin = .02, this.Speed = .002, this.Countdown = 500, this.wHg = 0, this.gU = !1, this.AiC = 0, this.DiC = 0, this.UiC = 0, this.CurValue = 0
    }
    Update(t, i) {
        if (!this.gU) return this.wHg = i, !(this.gU = !0);
        let s = i - this.wHg;
        s < -180 ? s += 360 : 180 < s && (s -= 360), this.wHg = i;
        i = s / t, i > this.YawSpeedMin ? this.xiC(1) : i < -this.YawSpeedMin ? this.xiC(-1) : this.xiC(0), i = this.CurValue;
        return this.iSo(t), i !== this.CurValue
    }
    xiC(t) {
        this.AiC = t
    }
    iSo(t) {
        0 < this.UiC ? (this.UiC -= t, this.UiC <= 0 && (this.UiC = 0)) : this.AiC !== this.DiC && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]UI移动", ["dir", this.AiC]), this.DiC = this.AiC, this.UiC = this.Countdown), this.CurValue !== this.DiC && (this.CurValue < this.DiC ? (this.CurValue += this.Speed * t, this.CurValue > this.DiC && (this.CurValue = this.DiC)) : (this.CurValue -= this.Speed * t, this.CurValue < this.DiC && (this.CurValue = this.DiC)))
    }
}
exports.AiMiSiHudUnitRotateMachine = AiMiSiHudUnitRotateMachine;
//# sourceMappingURL=AiMiSiHudUnitRotateMachine.js.map