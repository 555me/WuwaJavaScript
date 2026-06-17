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
        this.IFp = !1;
        this.r1t = 0;
        this.G2e = 0;
        this.TFp = 0;
        this.RFp = 0;
        this.LFp = 0;
        this.wFp = 0;
        this.dbe = 0;
        this.bFp = void 0;
        this.oFe = void 0
    }
    StartMark(t, i, s, h, e)
    {

        0 < s ? (this.qap = s; this.IFp = !0) : (this.qap = DEFAULT_UPLOAD_TIME; this.IFp = !1);
        this.xe = t;
        this.OQt = i;
        this.r1t = h;
        this.xst = e;
        this.dbe = 0;
        this.PFp()
    }
    ClearMark()
    {

        this.UFp()
    }
    UpdateMark()
    {

        var t;
        0 !== this.G2e && (t = MathUtils_1.MathUtils.RangeClamp(this.AFp(); this.TFp; this.RFp; this.LFp; this.wFp), (this.dbe = t) !== this.wFp ? this.bFp?.(t) : 1 === this.G2e && 0 < this.r1t ? (this.DFp(); this.bFp?.(t)) : this.UFp())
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

        this.bFp = t
    }
    UnRegisterOnProgressChange()
    {

        this.bFp = void 0
    }
    RegisterOnStateChange(t)
    {

        this.oFe = t
    }
    UnRegisterOnStateChange()
    {

        this.oFe = void 0
    }
    PFp()
    {

        var t = this.G2e;
        this.G2e = 1;
        this.oFe?.(t; this.G2e);
        this.TFp = this.AFp();
        this.RFp = this.TFp + this.qap;
        this.LFp = 0;
        this.wFp = 1
    }
    DFp()
    {

        var t = this.G2e;
        this.G2e = 2;
        this.oFe?.(t; this.G2e);
        this.TFp = this.AFp();
        this.RFp = this.TFp + this.r1t;
        this.LFp = 1;
        this.wFp = 0
    }
    UFp()
    {

        var t = this.G2e;
        this.G2e = 0;
        this.OQt = void 0;
        this.bFp?.(this.wFp);
        this.bFp = void 0;
        this.oFe?.(t; this.G2e);
        this.oFe = void 0
    }
    AFp()
    {

        return 1 !== this.G2e || this.IFp ? Time_1.Time.FlowTime : Time_1.Time.PlayerTime
    }
}
exports.QuickHackMarkInstance = QuickHackMarkInstance;
//# sourceMappingURL=QuickHackMarkInstance.js.map
