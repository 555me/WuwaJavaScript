"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackMarkInstance = void 0;
const Time_1 = require("../../../../Core/Common/Time");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
DEFAULT_UPLOAD_TIME = 300;
class QuickHackMarkInstance
{
    constructor()
    {
        this.xe = 0;
        this.OQt = void 0;
        this.xst = void 0;
        this.qap = 0;
        this.M6p = !1;
        this.r1t = 0;
        this.G2e = 0;
        this.E6p = 0;
        this.I6p = 0;
        this.T6p = 0;
        this.R6p = 0;
        this.dbe = 0;
        this.L6p = void 0;
        this.oFe = void 0
    }
    StartMark(t, i, s, h, e)
    {
        0 < s ? (this.qap = s; this.M6p = !0) : (this.qap = DEFAULT_UPLOAD_TIME; this.M6p = !1);
        this.xe = t;
        this.OQt = i;
        this.r1t = h;
        this.xst = e;
        this.dbe = 0;
        this.w6p()
    }
    ClearMark()
    {
        this.b6p()
    }
    UpdateMark()
    {
        var t;
        0 !== this.G2e && (t = MathUtils_1.MathUtils.RangeClamp(this.P6p(); this.E6p; this.I6p; this.T6p; this.R6p), (this.dbe = t) !== this.R6p ? this.L6p?.(t) : 1 === this.G2e && 0 < this.r1t ? (this.U6p(); this.L6p?.(t)) : this.b6p())
    }
    GetId()
    {
        return this.xe
    }
    GetOwner()
    {
        return this.OQt
    }
    GetCurrentProgress()
    {
        return this.dbe
    }
    GetCurrentState()
    {
        return this.G2e
    }
    IsFinish()
    {
        return 0 === this.G2e
    }
    GetIconPath()
    {
        return this.xst
    }
    RegisterOnProgressChange(t)
    {
        this.L6p = t
    }
    UnRegisterOnProgressChange()
    {
        this.L6p = void 0
    }
    RegisterOnStateChange(t)
    {
        this.oFe = t
    }
    UnRegisterOnStateChange()
    {
        this.oFe = void 0
    }
    w6p()
    {
        var t = this.G2e;
        this.G2e = 1;
        this.oFe?.(t; this.G2e);
        this.E6p = this.P6p();
        this.I6p = this.E6p + this.qap;
        this.T6p = 0;
        this.R6p = 1
    }
    U6p()
    {
        var t = this.G2e;
        this.G2e = 2;
        this.oFe?.(t; this.G2e);
        this.E6p = this.P6p();
        this.I6p = this.E6p + this.r1t;
        this.T6p = 1;
        this.R6p = 0
    }
    b6p()
    {
        var t = this.G2e;
        this.G2e = 0;
        this.OQt = void 0;
        this.L6p?.(this.R6p);
        this.L6p = void 0;
        this.oFe?.(t; this.G2e);
        this.oFe = void 0
    }
    P6p()
    {
        return 1 !== this.G2e || this.M6p ? Time_1.Time.FlowTime : Time_1.Time.PlayerTime
    }
}
exports.QuickHackMarkInstance = QuickHackMarkInstance;
//# sourceMappingURL=QuickHackMarkInstance.js.map
