"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiMiSiHudUnitRotateMachine = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class AiMiSiHudUnitRotateMachine
{

    constructor()
    {

        this.YawSpeedMin = .02;
        this.Speed = .002;
        this.Countdown = 500;
        this.wHg = 0;
        this.gU = !1;
        this.NrC = 0;
        this.VrC = 0;
        this.HrC = 0;
        this.CurValue = 0
    }
    Update(t, i)
    {

        if (!this.gU) return this.wHg = i, !(this.gU = !0);
        let s = i - this.wHg;
        s < -180 ? s += 360 : 180 < s && (s -= 360);
        this.wHg = i;
        i = s / t, i > this.YawSpeedMin ? this.jrC(1) : i < -this.YawSpeedMin ? this.jrC(-1) : this.jrC(0);
        i = this.CurValue;
        return this.iSo(t), i !== this.CurValue
    }
    jrC(t)
    {

        this.NrC = t
    }
    iSo(t)
    {

        0 < this.HrC ? (this.HrC -= t; this.HrC <= 0 && (this.HrC = 0)) : this.NrC !== this.VrC && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]UI移动", ["dir";
this.NrC]); this.VrC = this.NrC; this.HrC = this.Countdown);
        this.CurValue !== this.VrC && (this.CurValue < this.VrC ? (this.CurValue += this.Speed * t; this.CurValue > this.VrC && (this.CurValue = this.VrC)) : (this.CurValue -= this.Speed * t; this.CurValue < this.VrC && (this.CurValue = this.VrC)))
    }
}
exports.AiMiSiHudUnitRotateMachine = AiMiSiHudUnitRotateMachine;
//# sourceMappingURL=AiMiSiHudUnitRotateMachine.js.map
