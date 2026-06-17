"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbTimedStrikeDevice = void 0;
class FbTimedStrikeDevice
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.nWh = !1;
        this.Fke = 0;
        this.sWh = !1;
        this.aWh = 0;
        this.hWh = !1;
        this.lWh = 0;
        this.cCc = !1;
        this.uCc = 0;
        this.Tuh = !1;
        this.buh = 0;
        this.Jgc = !1;
        this.Zgc = 0;
        this.eCc = !1;
        this.tCc = 0;
        this.Su1 = !1;
        this.Mu1 = 0;
        this.uk1 = !1;
        this.ck1 = 0;
        this.dk1 = !1;
        this.mk1 = 0
    }
    static Create(t)
    {

        if (t) return new FbTimedStrikeDevice(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get MaxValue()
    {

        return this.nWh || (this.nWh = !0; this.Fke = this.FbDataInternal.maxValue());
        this.Fke
    }
    get InitValue()
    {

        return this.sWh || (this.sWh = !0; this.aWh = this.FbDataInternal.initValue());
        this.aWh
    }
    get ProgressPerformanceAttribute()
    {

        return this.hWh || (this.hWh = !0; this.lWh = this.FbDataInternal.progressPerformanceAttribute());
        this.lWh
    }
    get AddValue()
    {

        return this.cCc || (this.cCc = !0; this.uCc = this.FbDataInternal.addValue());
        this.uCc
    }
    get Timeout()
    {

        return this.Tuh || (this.Tuh = !0; this.buh = this.FbDataInternal.timeout());
        this.buh
    }
    get FallbackValue()
    {

        return this.Jgc || (this.Jgc = !0; this.Zgc = this.FbDataInternal.fallbackValue());
        this.Zgc
    }
    get FallbackInterval()
    {

        return this.eCc || (this.eCc = !0; this.tCc = this.FbDataInternal.fallbackInterval());
        this.tCc
    }
    get ZeroValuePerformanceAttribute()
    {

        return this.Su1 || (this.Su1 = !0; this.Mu1 = this.FbDataInternal.zeroValuePerformanceAttribute());
        this.Mu1
    }
    get AscendPerformanceAttribute()
    {

        return this.uk1 || (this.uk1 = !0; this.ck1 = this.FbDataInternal.ascendPerformanceAttribute());
        this.ck1
    }
    get DescendPerformanceAttribute()
    {

        return this.dk1 || (this.dk1 = !0; this.mk1 = this.FbDataInternal.descendPerformanceAttribute());
        this.mk1
    }
}
exports.FbTimedStrikeDevice = FbTimedStrikeDevice;
//# sourceMappingURL=FbTimedStrikeDevice.js.map
