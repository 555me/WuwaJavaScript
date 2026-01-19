"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSpeedColorMachine = void 0;
const UE = require("ue"),
    COLOR_NUM = 3,
    DURATION = 350;

function sRGBToLinear(t) {
    return t <= .04045 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4)
}

function linearToSRGB(t) {
    return t <= .0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - .055
}
class MotorcycleSpeedColorMachine {
    constructor() {
        this.R9f = [0, 0, 0], this.L9f = [0, 0, 0], this.Ist = [0, 0, 0], this.wlh = "", this.lRe = void 0, this.w9f = !1, this.Duration = DURATION, this.IsLerpInLinearSpace = !1
    }
    Init(t, i) {
        this.wlh = t, this.P9f(t, this.R9f), this.P9f(t, this.L9f), i && (this.Duration = i, this.Ist[0] = this.Ist[1] = this.Ist[2] = 0), this.w9f = !0, this.lRe = UE.LinearColor.FromSRGBColor(UE.Color.FromHex(t))
    }
    P9f(i, s) {
        for (let t = 0; t < COLOR_NUM; t++) s[t] = parseInt(i.substring(2 * t, 2 * (t + 1)), 16), this.IsLerpInLinearSpace && (s[t] = sRGBToLinear(s[t] / 255))
    }
    SetTargetColor(t) {
        if (t !== this.wlh) {
            this.wlh = t, this.P9f(t, this.L9f);
            for (let t = 0; t < COLOR_NUM; t++) this.Ist[t] = (this.L9f[t] - this.R9f[t]) / this.Duration;
            this.w9f = !1
        }
    }
    Update(i) {
        if (this.w9f) return !1;
        let s = 0;
        for (let t = 0; t < COLOR_NUM; t++) {
            var h = this.Ist[t];
            0 === h ? s += 1 : (this.R9f[t] += h * i, 0 < h ? this.R9f[t] >= this.L9f[t] && (this.R9f[t] = this.L9f[t], this.Ist[t] = 0, s += 1) : this.R9f[t] <= this.L9f[t] && (this.R9f[t] = this.L9f[t], this.Ist[t] = 0, s += 1))
        }
        return this.IsLerpInLinearSpace ? (this.lRe.R = linearToSRGB(this.R9f[0]), this.lRe.G = linearToSRGB(this.R9f[1]), this.lRe.B = linearToSRGB(this.R9f[2])) : (this.lRe.R = this.R9f[0] / 255, this.lRe.G = this.R9f[1] / 255, this.lRe.B = this.R9f[2] / 255), s === COLOR_NUM && (this.w9f = !0), !0
    }
    GetColor() {
        return this.lRe
    }
}
exports.MotorcycleSpeedColorMachine = MotorcycleSpeedColorMachine;
//# sourceMappingURL=MotorcycleSpeedColorMachine.js.map