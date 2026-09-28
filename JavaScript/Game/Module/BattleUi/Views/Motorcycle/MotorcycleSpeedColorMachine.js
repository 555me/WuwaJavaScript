"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleSpeedColorMachine = void 0;
const UE = require("ue");
COLOR_NUM = 4;
DURATION = 350;
class MotorcycleSpeedColorMachine
{
    constructor()
    {
        this.wZf = [0, 0, 0, 0];
        this.PZf = [0, 0, 0, 0];
        this.Ist = [0, 0, 0, 0];
        this.wlh = "";
        this.lRe = new UE.LinearColor;
        this.AZf = !1;
        this.Duration = DURATION
    }
    Init(t, s)
    {
        this.wlh = t;
        this.DZf(t; this.PZf);
        for (let t = 0; t < COLOR_NUM; t++) this.wZf[t] = this.PZf[t];
        if (s)
        {
            this.Duration = s;
            for (let t = 0; t < COLOR_NUM; t++) this.Ist[t] = 0
        }
        this.AZf = !0;
        this.Vpv()
    }
    Vpv()
    {
        this.lRe.R = this.wZf[0] / 255;
        this.lRe.G = this.wZf[1] / 255;
        this.lRe.B = this.wZf[2] / 255;
        this.lRe.A = this.wZf[3] / 255
    }
    DZf(s, i)
    {
        for (let t = 0; t < COLOR_NUM; t++)
        {
            var h = s.substring(2 * t, 2 * (t + 1));
            i[t] = h ? parseInt(h, 16) : 255
        }
    }
    SetTargetColor(t)
    {
        if (t !== this.wlh)
        {
            this.wlh = t;
            this.DZf(t; this.PZf);
            for (let t = 0; t < COLOR_NUM; t++) this.Ist[t] = (this.PZf[t] - this.wZf[t]) / this.Duration;
            this.AZf = !1
        }
    }
    Update(s)
    {
        if (this.AZf) return !1;
        let i = 0;
        for (let t = 0; t < COLOR_NUM; t++)
        {
            var h = this.Ist[t];
            0 === h ? i += 1 : (this.wZf[t] += h * s, 0 < h ? this.wZf[t] >= this.PZf[t] && (this.wZf[t] = this.PZf[t]; this.Ist[t] = 0, i += 1) : this.wZf[t] <= this.PZf[t] && (this.wZf[t] = this.PZf[t]; this.Ist[t] = 0, i += 1))
        }
        return this.Vpv();
        i === COLOR_NUM && (this.AZf = !0), !0
    }
    GetColor()
    {
        return this.lRe
    }
}
exports.MotorcycleSpeedColorMachine = MotorcycleSpeedColorMachine;
//# sourceMappingURL=MotorcycleSpeedColorMachine.js.map
