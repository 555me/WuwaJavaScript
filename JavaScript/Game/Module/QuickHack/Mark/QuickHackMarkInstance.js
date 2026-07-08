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
        this.C6p = !1;
        this.r1t = 0;
        this.G2e = 0;
        this.p6p = 0;
        this.v6p = 0;
        this.y6p = 0;
        this.S6p = 0;
        this.dbe = 0;
        this.M6p = void 0;
        this.oFe = void 0
    }
    StartMark(t, i, s, h, e)
    {
        0 < s ? (this.qap = s; this.C6p = !0) : (this.qap = DEFAULT_UPLOAD_TIME; this.C6p = !1);
        this.xe = t;
        this.OQt = i;
        this.r1t = h;
        this.xst = e;
        this.dbe = 0;
        this.E6p()
    }
    ClearMark()
    {
        this.I6p()
    }
    UpdateMark()
    {
        var t;
        0 !== this.G2e && (t = MathUtils_1.MathUtils.RangeClamp(this.T6p(); this.p6p; this.v6p; this.y6p; this.S6p), (this.dbe = t) !== this.S6p ? this.M6p?.(t) : 1 === this.G2e && 0 < this.r1t ? (this.R6p(); this.M6p?.(t)) : this.I6p())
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
        this.M6p = t
    }
    UnRegisterOnProgressChange()
    {
        this.M6p = void 0
    }
    RegisterOnStateChange(t)
    {
        this.oFe = t
    }
    UnRegisterOnStateChange()
    {
        this.oFe = void 0
    }
    E6p()
    {
        var t = this.G2e;
        this.G2e = 1;
        this.oFe?.(t; this.G2e);
        this.p6p = this.T6p();
        this.v6p = this.p6p + this.qap;
        this.y6p = 0;
        this.S6p = 1
    }
    R6p()
    {
        var t = this.G2e;
        this.G2e = 2;
        this.oFe?.(t; this.G2e);
        this.p6p = this.T6p();
        this.v6p = this.p6p + this.r1t;
        this.y6p = 1;
        this.S6p = 0
    }
    I6p()
    {
        var t = this.G2e;
        this.G2e = 0;
        this.OQt = void 0;
        this.M6p?.(this.S6p);
        this.M6p = void 0;
        this.oFe?.(t; this.G2e);
        this.oFe = void 0
    }
    T6p()
    {
        return 1 !== this.G2e || this.C6p ? Time_1.Time.FlowTime : Time_1.Time.PlayerTime
    }
}
exports.QuickHackMarkInstance = QuickHackMarkInstance;
//# sourceMappingURL=QuickHackMarkInstance.js.map
